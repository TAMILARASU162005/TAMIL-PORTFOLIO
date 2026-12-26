import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { Router } from 'express';
import OpenAI from 'openai';
import { buildSystemPrompt } from '../data/portfolioKnowledge.js';
import { chatRateLimiter } from '../middleware/rateLimiter.js';
import { validateChatRequest } from '../middleware/validateChat.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ENV_PATH = path.resolve(__dirname, '..', '.env');

const FREE_PROVIDER = {
  provider: 'Free AI',
  baseURL: 'https://text.pollinations.ai/openai',
  model: 'openai',
  apiKey: 'pollinations-free',
};

const router = Router();

function detectProvider(apiKey, rawModel, rawBaseUrl, providerSetting) {
  const mode = (providerSetting || '').trim().toLowerCase();

  if (mode === 'free') {
    return { ...FREE_PROVIDER, isFreeMode: true };
  }

  const cleanModel = (rawModel || '').trim();
  const isDefaultOrPlaceholderModel =
    !cleanModel ||
    cleanModel === 'your_supported_model_name' ||
    cleanModel === 'gpt-4o-mini';

  if (apiKey.startsWith('gsk_')) {
    return {
      provider: 'Groq Free',
      baseURL: rawBaseUrl || 'https://api.groq.com/openai/v1',
      model: isDefaultOrPlaceholderModel ? 'llama-3.3-70b-versatile' : cleanModel,
      apiKey,
      isFreeMode: false,
    };
  }

  if (apiKey.startsWith('AIza')) {
    return {
      provider: 'Gemini Free',
      baseURL: rawBaseUrl || 'https://generativelanguage.googleapis.com/v1beta/openai/',
      model: isDefaultOrPlaceholderModel ? 'gemini-2.5-flash' : cleanModel,
      apiKey,
      isFreeMode: false,
    };
  }

  if (apiKey.startsWith('sk-or-')) {
    return {
      provider: 'OpenRouter',
      baseURL: rawBaseUrl || 'https://openrouter.ai/api/v1',
      model: isDefaultOrPlaceholderModel
        ? 'meta-llama/llama-3.3-70b-instruct:free'
        : cleanModel,
      apiKey,
      isFreeMode: false,
    };
  }

  return {
    provider: rawBaseUrl ? 'Custom AI' : 'OpenAI',
    baseURL: rawBaseUrl || undefined,
    model:
      cleanModel && cleanModel !== 'your_supported_model_name'
        ? cleanModel
        : 'gpt-4o-mini',
    apiKey,
    isFreeMode: false,
  };
}

function getConfigStatus() {
  if (fs.existsSync(ENV_PATH)) {
    dotenv.config({ path: ENV_PATH, override: true });
  }

  const providerSetting = (process.env.AI_PROVIDER || '').trim().toLowerCase();
  const apiKey = (
    process.env.AI_API_KEY ||
    process.env.GROQ_API_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.OPENAI_API_KEY ||
    ''
  ).trim();

  const rawModel = (process.env.AI_MODEL || process.env.OPENAI_MODEL || '').trim();
  const rawBaseUrl = (process.env.AI_BASE_URL || process.env.OPENAI_BASE_URL || '').trim();

  const isPlaceholder =
    !apiKey ||
    apiKey === 'your_api_key_here' ||
    apiKey === 'sk-...' ||
    apiKey.includes('your_api_key') ||
    apiKey.length < 20;

  if (providerSetting === 'free' || (providerSetting !== 'strict' && isPlaceholder)) {
    return {
      ...FREE_PROVIDER,
      hasValidKey: true,
      hasValidModel: true,
    };
  }

  const detected = detectProvider(apiKey, rawModel, rawBaseUrl, providerSetting);
  return {
    apiKey: detected.apiKey,
    provider: detected.provider,
    model: detected.model,
    baseURL: detected.baseURL,
    isFreeMode: detected.isFreeMode,
    hasValidKey: !isPlaceholder,
    hasValidModel: Boolean(detected.model),
  };
}

router.get('/health', (_req, res) => {
  const { hasValidKey, hasValidModel, model, provider } = getConfigStatus();
  res.json({
    ok: true,
    configured: hasValidKey && hasValidModel,
    hasApiKey: hasValidKey,
    hasModel: hasValidModel,
    provider: hasValidKey ? provider : null,
    model: hasValidKey && hasValidModel ? model : null,
  });
});

async function runCompletion(config, conversation, wantsStream, signal) {
  const client = new OpenAI({
    apiKey: config.apiKey,
    ...(config.baseURL ? { baseURL: config.baseURL } : {}),
  });

  if (!wantsStream) {
    return client.chat.completions.create(
      {
        model: config.model,
        messages: conversation,
        temperature: 0.4,
        max_tokens: 750,
      },
      { signal }
    );
  }

  return client.chat.completions.create(
    {
      model: config.model,
      messages: conversation,
      temperature: 0.4,
      max_tokens: 750,
      stream: true,
    },
    { signal }
  );
}

router.post('/chat', chatRateLimiter, validateChatRequest, async (req, res) => {
  let config = getConfigStatus();

  const conversation = [
    { role: 'system', content: buildSystemPrompt() },
    ...req.sanitizedMessages,
  ];

  const abortController = new AbortController();
  req.on('close', () => {
    if (!res.writableEnded) {
      abortController.abort();
    }
  });

  const executeWithFallback = async (wantsStream) => {
    try {
      return await runCompletion(config, conversation, wantsStream, abortController.signal);
    } catch (err) {
      const status = err?.status;
      const msg = String(err?.message || '').toLowerCase();
      const shouldFallbackFree =
        !config.isFreeMode &&
        (status === 429 ||
          status === 401 ||
          msg.includes('no credits remaining') ||
          msg.includes('exceeded your current quota'));

      if (shouldFallbackFree) {
        console.warn('[TAMIL AI] Primary provider returned', status, '— falling back to Free AI endpoint.');
        config = { ...FREE_PROVIDER, isFreeMode: true };
        return runCompletion(config, conversation, wantsStream, abortController.signal);
      }
      throw err;
    }
  };

  if (!req.wantsStream) {
    try {
      const completion = await executeWithFallback(false);
      const reply = completion.choices?.[0]?.message?.content?.trim() || '';
      return res.json({ reply, model: config.model, provider: config.provider });
    } catch (error) {
      return handleOpenAiError(error, res, false);
    }
  }

  try {
    const stream = await executeWithFallback(true);

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    let emittedAny = false;
    for await (const chunk of stream) {
      if (abortController.signal.aborted) break;
      const delta = chunk.choices?.[0]?.delta?.content;
      if (delta) {
        emittedAny = true;
        res.write(`data: ${JSON.stringify({ delta })}\n\n`);
      }
    }

    if (!emittedAny && !abortController.signal.aborted) {
      const fallbackCompletion = await runCompletion(
        FREE_PROVIDER,
        conversation,
        false,
        abortController.signal
      );
      const fallbackText = fallbackCompletion.choices?.[0]?.message?.content?.trim();
      if (fallbackText) {
        res.write(`data: ${JSON.stringify({ delta: fallbackText })}\n\n`);
      }
    }

    if (!abortController.signal.aborted) {
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    }
  } catch (error) {
    if (abortController.signal.aborted) return;
    handleOpenAiError(error, res, res.headersSent);
  }
});

function handleOpenAiError(error, res, headersAlreadySent) {
  const status = error?.status || 500;
  let errorCode = 'AI_SERVICE_ERROR';
  let userMessage = 'Failed to generate a response from the AI service. Please try again.';

  if (status === 401) {
    errorCode = 'INVALID_API_KEY';
    userMessage =
      'The configured API key was rejected (401 Unauthorized). Check backend/.env or set AI_PROVIDER=free.';
  } else if (status === 404) {
    errorCode = 'INVALID_MODEL';
    userMessage =
      'The configured AI model was not found. Check OPENAI_MODEL in backend/.env or set AI_PROVIDER=free.';
  } else if (status === 429) {
    errorCode = 'OPENAI_RATE_LIMIT';
    userMessage = 'AI rate limit reached (429). Please wait a few seconds and retry.';
  }

  console.error(`[TAMIL AI Error] status=${status} code=${errorCode}`, error?.message || '');

  if (headersAlreadySent) {
    res.write(`data: ${JSON.stringify({ error: errorCode, message: userMessage })}\n\n`);
    res.end();
    return;
  }

  res.status(status >= 400 && status < 600 ? status : 500).json({
    error: errorCode,
    message: userMessage,
  });
}

export default router;
