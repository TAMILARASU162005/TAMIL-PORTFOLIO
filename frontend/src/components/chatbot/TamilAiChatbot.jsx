import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  X,
  Trash2,
  History,
  Plus,
  Maximize2,
  Minimize2,
  Square,
  Sparkles,
} from 'lucide-react';
import { CHATBOT_CONFIG } from '../../data/chatbotConfig';
import ChatbotAvatar from './ChatbotAvatar';
import ChatWelcomeView from './ChatWelcomeView';
import ChatMessageBubble from './ChatMessageBubble';
import ChatHistoryDrawer from './ChatHistoryDrawer';

const STORAGE_KEY = 'tamil_ai_chat_sessions_v1';

function createTimestamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createEmptySession() {
  return {
    id: `chat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: Date.now(),
    messages: [],
  };
}

function loadSavedSessions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [createEmptySession()];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // Ignore storage issues
  }
  return [createEmptySession()];
}

export default function TamilAiChatbot({ isOpen: controlledOpen, onOpenChange }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setIsOpen = (val) => {
    const next = typeof val === 'function' ? val(isOpen) : val;
    if (onOpenChange) onOpenChange(next);
    else setInternalOpen(next);
  };

  const [isExpanded, setIsExpanded] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [sessions, setSessions] = useState(() => loadSavedSessions());
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [backendStatus, setBackendStatus] = useState(null);
  const [resolvedApiBase, setResolvedApiBase] = useState(CHATBOT_CONFIG.apiBaseUrl);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const abortRef = useRef(null);

  const resolvedSessionId = activeSessionId || sessions[0]?.id;
  const activeSession =
    sessions.find((s) => s.id === resolvedSessionId) || sessions[0];

  // Persist chat history
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions.slice(0, 12)));
    } catch {
      // Ignore quota errors
    }
  }, [sessions]);

  const checkHealth = async () => {
    const candidates = [CHATBOT_CONFIG.apiBaseUrl];
    if (
      !CHATBOT_CONFIG.apiBaseUrl &&
      typeof window !== 'undefined' &&
      ['localhost', '127.0.0.1'].includes(window.location.hostname)
    ) {
      candidates.push('http://127.0.0.1:5000');
    }

    for (const base of candidates) {
      try {
        const res = await fetch(`${base}/api/health`);
        if (!res.ok) continue;
        const data = await res.json();
        setResolvedApiBase(base);

        if (!data.hasApiKey) {
          setBackendStatus({
            online: true,
            configured: false,
            label: 'Free Key Ready',
            reason:
              'Backend is online on port 5000! Paste a FREE Groq key (console.groq.com/keys) or Gemini key (aistudio.google.com/apikey) into backend/.env and click Retry Connection.',
          });
        } else if (!data.hasModel) {
          setBackendStatus({
            online: true,
            configured: false,
            label: 'Set Model',
            reason:
              'Express backend is connected on port 5000, but OPENAI_MODEL in backend/.env is missing.',
          });
        } else {
          setBackendStatus({
            online: true,
            configured: true,
            label: data.provider === 'Free AI' ? 'Online • Free AI' : `Online • ${data.model}`,
            reason: null,
          });
        }
        return;
      } catch {
        // try next candidate
      }
    }

    setBackendStatus({
      online: false,
      configured: false,
      label: 'Backend Offline',
      reason:
        'Unable to reach the Express AI server on port 5000. Run "npm run dev" (starts both frontend and backend) or "npm run backend".',
    });
  };

  // Check real backend & OpenAI configuration status when opened
  useEffect(() => {
    if (!isOpen) return;
    checkHealth();
  }, [isOpen]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession?.messages, isStreaming, isOpen]);

  const updateActiveMessages = (updater) => {
    setSessions((prev) =>
      prev.map((session) =>
        session.id === activeSession.id
          ? { ...session, messages: updater(session.messages) }
          : session
      )
    );
  };

  const handleStopStreaming = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  };

  const handleNewChat = () => {
    handleStopStreaming();
    const fresh = createEmptySession();
    setSessions((prev) => [fresh, ...prev].slice(0, 12));
    setActiveSessionId(fresh.id);
    setInput('');
  };

  const handleClearCurrent = () => {
    handleStopStreaming();
    updateActiveMessages(() => []);
  };

  const handleDeleteSession = (id) => {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (next.length === 0) {
        const fresh = createEmptySession();
        setActiveSessionId(fresh.id);
        return [fresh];
      }
      if (id === activeSessionId) {
        setActiveSessionId(next[0].id);
      }
      return next;
    });
  };

  const sendMessage = async (textOverride) => {
    const trimmed = (typeof textOverride === 'string' ? textOverride : input).trim();
    if (!trimmed || isStreaming) return;
    if (trimmed.length > CHATBOT_CONFIG.maxMessageLength) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: createTimestamp(),
    };

    const assistantId = `a-${Date.now() + 1}`;
    const placeholderAssistant = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: createTimestamp(),
      isError: false,
    };

    const historyForApi = [
      ...activeSession.messages
        .filter((m) => !m.isError && m.content.trim())
        .slice(-16)
        .map((m) => ({ role: m.role, content: m.content })),
      { role: 'user', content: trimmed },
    ];

    setInput('');
    updateActiveMessages((msgs) => [...msgs, userMsg, placeholderAssistant]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(`${resolvedApiBase}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: historyForApi, stream: true }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';

      if (!response.ok) {
        let errorMessage = `Request failed (${response.status}).`;
        if (contentType.includes('application/json')) {
          const errJson = await response.json();
          errorMessage = errJson.message || errorMessage;
        }
        throw new Error(errorMessage);
      }

      if (contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split('\n\n');
          buffer = events.pop() || '';

          for (const evt of events) {
            const line = evt
              .split('\n')
              .find((l) => l.startsWith('data:'));
            if (!line) continue;
            const payloadStr = line.slice(5).trim();
            if (!payloadStr) continue;
            const payload = JSON.parse(payloadStr);

            if (payload.error) {
              throw new Error(payload.message || 'Streaming error from AI service.');
            }
            if (payload.delta) {
              updateActiveMessages((msgs) =>
                msgs.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content + payload.delta }
                    : m
                )
              );
            }
          }
        }
      } else {
        const data = await response.json();
        updateActiveMessages((msgs) =>
          msgs.map((m) =>
            m.id === assistantId
              ? { ...m, content: data.reply || 'No response received.' }
              : m
          )
        );
      }
    } catch (err) {
      if (err.name === 'AbortError') return;

      const fallbackMessage =
        err.message === 'Failed to fetch'
          ? 'Could not reach the backend server at /api/chat. Ensure the Express server is running (npm run backend) and OPENAI_API_KEY is configured in backend/.env.'
          : err.message || 'Unable to connect to TAMIL AI right now.';

      updateActiveMessages((msgs) =>
        msgs.map((m) =>
          m.id === assistantId
            ? { ...m, content: fallbackMessage, isError: true }
            : m
        )
      );
    } finally {
      abortRef.current = null;
      setIsStreaming(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const hasMessages = activeSession.messages.length > 0;

  return (
    <div className="fixed bottom-20 right-4 z-[80] md:bottom-6 md:right-6">
      {/* Expandable Futuristic Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="TAMIL AI Chatbot"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className={`relative mb-3 flex flex-col overflow-hidden rounded-3xl border border-[#8B5CF6]/40 bg-[#050508]/95 shadow-[0_24px_80px_rgba(0,0,0,0.88),0_0_45px_rgba(139,92,246,0.18)] backdrop-blur-2xl ${
              isExpanded
                ? 'h-[72dvh] max-h-[85vh] w-[calc(100vw-2rem)] sm:h-[650px] sm:w-[540px]'
                : 'h-[66dvh] max-h-[600px] w-[calc(100vw-2rem)] sm:h-[74dvh] sm:w-[410px]'
            }`}
          >
            {/* Ambient Top Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#FF1744]/20 via-[#8B5CF6]/25 to-[#FF1744]/20 blur-3xl"
            />

            {/* Header */}
            <header className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 bg-[#0a0912]/90 px-4 py-3">
              <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden">
                <ChatbotAvatar size="sm" isSpeaking={isStreaming} animateIdle />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3 className="whitespace-nowrap font-display text-sm font-bold tracking-wide text-white">
                      {CHATBOT_CONFIG.assistantName}
                    </h3>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-white/10 bg-[#101018] px-2 py-0.5 font-mono text-[9px] text-[#A1A1AA]">
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isStreaming
                            ? 'animate-ping bg-[#FF1744]'
                            : backendStatus?.configured
                            ? 'bg-emerald-400'
                            : 'bg-[#FF1744]'
                        }`}
                      />
                      {isStreaming
                        ? 'Speaking...'
                        : backendStatus?.label || 'Checking...'}
                    </span>
                  </div>
                  <p className="hidden truncate font-mono text-[10px] text-[#A1A1AA] sm:block">
                    {CHATBOT_CONFIG.assistantRole}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => setHistoryOpen((prev) => !prev)}
                  title="Chat History"
                  aria-label="Chat History"
                  className="rounded-lg border border-white/10 bg-[#101018] p-2 text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
                >
                  <History className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleNewChat}
                  title="New Conversation"
                  aria-label="New Conversation"
                  className="rounded-lg border border-white/10 bg-[#101018] p-2 text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>

                {hasMessages && (
                  <button
                    type="button"
                    onClick={handleClearCurrent}
                    title="Clear Conversation"
                    aria-label="Clear Conversation"
                    className="rounded-lg border border-white/10 bg-[#101018] p-2 text-[#A1A1AA] transition-colors hover:border-[#FF1744]/50 hover:text-[#FF1744]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  title={isExpanded ? 'Compact size' : 'Expand size'}
                  aria-label={isExpanded ? 'Compact chat window' : 'Expand chat window'}
                  className="hidden sm:inline-flex rounded-lg border border-white/10 bg-[#101018] p-2 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
                >
                  {isExpanded ? (
                    <Minimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close TAMIL AI"
                  aria-label="Close TAMIL AI"
                  className="rounded-lg border border-white/10 bg-[#101018] p-2 text-[#A1A1AA] transition-colors hover:border-[#FF1744]/50 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </header>

            {/* Chat Body (Welcome Hub OR Live Messages) */}
            <div className="relative flex-1 overflow-y-auto px-4 py-4">
              <ChatHistoryDrawer
                isOpen={historyOpen}
                sessions={sessions}
                activeSessionId={activeSession.id}
                onSelectSession={(id) => setActiveSessionId(id)}
                onNewChat={handleNewChat}
                onDeleteSession={handleDeleteSession}
                onClose={() => setHistoryOpen(false)}
              />

              {!hasMessages ? (
                <ChatWelcomeView
                  onSelectQuestion={(q) => sendMessage(q)}
                  backendStatus={backendStatus}
                  onRetryHealth={checkHealth}
                />
              ) : (
                <div className="space-y-4">
                  {/* Small Welcome Context Bubble */}
                  <div className="rounded-xl border border-white/[0.07] bg-[#0b0a14]/80 px-3.5 py-2.5 text-xs text-[#A1A1AA]">
                    <span className="font-semibold text-white">TAMIL AI:</span>{' '}
                    Ask anything about Tamilarasu S&apos;s skills, projects, internships,
                    certifications, or contact links.
                  </div>

                  {activeSession.messages.map((msg, idx) => {
                    const isLast = idx === activeSession.messages.length - 1;
                    return (
                      <ChatMessageBubble
                        key={msg.id}
                        message={msg}
                        isStreamingThis={isStreaming && isLast && msg.role === 'assistant'}
                      />
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Speaking Glow Bar when Generating */}
            {isStreaming && (
              <div className="flex items-center justify-between border-t border-[#8B5CF6]/25 bg-[#0e0a1a] px-4 py-1.5 font-mono text-[10px] text-[#A78BFA]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3 animate-pulse text-[#FF1744]" />
                  <span>TAMIL AI is generating response...</span>
                </span>
                <button
                  type="button"
                  onClick={handleStopStreaming}
                  className="inline-flex items-center gap-1 text-[#FF1744] hover:text-white"
                >
                  <Square className="h-2.5 w-2.5 fill-current" />
                  <span>Stop</span>
                </button>
              </div>
            )}

            {/* Rounded Pill Input Bar inspired by Reference Screen 2 */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="border-t border-white/10 bg-[#08070e]/95 p-3"
            >
              <div className="flex items-end gap-2 rounded-2xl border border-[#8B5CF6]/35 bg-[#100f1a] px-3.5 py-2 focus-within:border-[#FF1744]/70">
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={input}
                  maxLength={CHATBOT_CONFIG.maxMessageLength}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask TAMIL AI anything..."
                  aria-label="Ask TAMIL AI anything"
                  className="max-h-24 flex-1 resize-none bg-transparent py-1 text-base leading-relaxed text-white placeholder-[#A1A1AA]/65 outline-none sm:text-[13px]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isStreaming}
                  aria-label="Send message to TAMIL AI"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] text-white shadow-[0_0_16px_rgba(255,23,68,0.35)] transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 sm:h-8 sm:w-8"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-1.5 flex items-center justify-between px-1 font-mono text-[9px] text-[#A1A1AA]/70">
                <span>Enter to send • Shift+Enter for new line</span>
                <span>
                  {input.length}/{CHATBOT_CONFIG.maxMessageLength}
                </span>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button with 3D Miniature Avatar */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close TAMIL AI Assistant' : 'Open TAMIL AI Assistant'}
          className="group relative flex items-center gap-3 rounded-full border border-[#8B5CF6]/55 bg-[#090812]/95 p-1.5 pr-4 shadow-[0_12px_36px_rgba(0,0,0,0.8),0_0_28px_rgba(139,92,246,0.28)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF1744]"
        >
          <ChatbotAvatar size="md" isSpeaking={isStreaming} animateIdle />
          <div className="text-left">
            <div className="flex items-center gap-1.5 font-display text-xs font-bold tracking-wider text-white uppercase">
              <span>{CHATBOT_CONFIG.assistantName}</span>
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </div>
            <div className="font-mono text-[10px] text-[#A1A1AA] group-hover:text-white">
              {isOpen ? 'Minimize Chat' : 'Ask Portfolio AI'}
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
