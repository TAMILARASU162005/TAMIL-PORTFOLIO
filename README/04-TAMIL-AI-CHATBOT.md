# 04 — TAMIL AI Chatbot Concept & Backend Specification

**TAMIL AI** is the custom personal AI portfolio assistant integrated across the bottom-right launcher and command palette (`Ctrl + K`).

---

## Assistant Identity & UI Modules (`frontend/src/components/chatbot/`)

- **Avatar (`ChatbotAvatar.jsx`)**: Uses the 3D cartoon miniature developer avatar (`/images/tamil-avatar.png`) with an idle floating motion, gentle tilt, and an active glowing red/purple pulse ring while responses stream.
- **Welcome Hub (`ChatWelcomeView.jsx`)**: Greets visitors with a 2×2 quick-prompt card grid and all 7 suggested recruiter questions:
  - `Who is Tamilarasu?`
  - `What are his technical skills?`
  - `Tell me about his projects.`
  - `Explain ScreenSense 3D.`
  - `What is ServiceSnap AI?`
  - `What internship experience does he have?`
  - `How can I contact him?`
- **Message Bubbles (`ChatMessageBubble.jsx`)**: Renders rounded user & AI bubbles, timestamps (`HH:MM`), safe Markdown formatting (headings, lists, bold text, inline code, clickable `[label](url)` links), copyable fenced code blocks, and a `Copy` response button.
- **Session Memory (`ChatHistoryDrawer.jsx`, `TamilAiChatbot.jsx`)**: Persists up to 12 conversations locally in `localStorage` (`tamil_ai_chat_sessions_v1`), allowing users to switch conversations, delete threads, clear chat, or start a `New Conversation`.
- **Keyboard & Stream Controls**: Supports `Enter` to send, `Shift + Enter` for newlines, auto-scroll, character counter (`1200` max), `Stop` abort control during streaming, and a `Retry Connection` button.

---

## Grounded Knowledge Architecture (`backend/data/portfolioKnowledge.js`)

The Express server never relies on ungrounded general knowledge when answering questions about Tamilarasu S. `buildSystemPrompt()` serializes `PORTFOLIO_KNOWLEDGE` directly into the `system` prompt with strict grounding rules:
- Answer only from verified facts inside `PORTFOLIO_KNOWLEDGE` (identity, contact links, skills, projects, internships, certifications).
- Never invent grades, CGPA, unlisted companies, private repository URLs, or synthetic metrics.
- When asked for unavailable details, state transparently what is not listed and offer Tamilarasu's direct contact channels.

---

## Backend API Endpoints (`backend/routes/chat.js`)

### 1. `GET /api/health`
Reloads `backend/.env` and returns live readiness without exposing secrets:
```json
{
  "ok": true,
  "configured": true,
  "hasApiKey": true,
  "hasModel": true,
  "provider": "Free AI",
  "model": "openai"
}
```

### 2. `POST /api/chat`
Processes multi-turn conversations and streams completions via Server-Sent Events (`stream: true`, default) or returns a single JSON payload (`stream: false`).

**Request Body:**
```json
{
  "messages": [
    { "role": "user", "content": "Explain ScreenSense 3D." }
  ],
  "stream": true
}
```

**SSE Stream Events:**
- `data: {"delta":"..."}` — incremental token chunks
- `data: {"done":true}` — stream completed cleanly
- `data: {"error":"ERROR_CODE","message":"..."}` — structured safe error

---

## Zero-Cost & Multi-Provider AI Routing

`backend/routes/chat.js` routes seamlessly through the official `openai` Node SDK across multiple providers:

| Configuration / Key Prefix | Selected Provider | Base URL | Default Model |
| --- | --- | --- | --- |
| `AI_PROVIDER=free` (or placeholder key) | **Free AI** (Pollinations) | `https://text.pollinations.ai/openai` | `openai` |
| Key starting with `gsk_` | **Groq Free** | `https://api.groq.com/openai/v1` | `llama-3.3-70b-versatile` |
| Key starting with `AIza` | **Gemini Free** | `https://generativelanguage.googleapis.com/v1beta/openai/` | `gemini-2.5-flash` |
| Key starting with `sk-or-` | **OpenRouter** | `https://openrouter.ai/api/v1` | `meta-llama/llama-3.3-70b-instruct:free` |
| Key starting with `sk-` | **OpenAI** | Default OpenAI endpoint (or `OPENAI_BASE_URL`) | `gpt-4o-mini` |

If a configured provider rejects a key (`401`) or has `$0` billing credits (`429`), `executeWithFallback()` automatically fails over to the Free AI endpoint unless `AI_PROVIDER=strict`.

---

## Security & Input Validation

- **API Key Isolation**: All AI keys stay strictly inside `backend/.env` (excluded in `.gitignore`) and are never bundled into `frontend/dist`.
- **Rate Limiting (`backend/middleware/rateLimiter.js`)**: `20` requests per `60` seconds per IP on `/api/chat`, returning HTTP `429 RATE_LIMITED`.
- **Schema & Length Validation (`backend/middleware/validateChat.js`)**:
  - Enforces non-empty `messages` array (max `20` messages).
  - Restricts `role` strictly to `"user"` or `"assistant"`, requiring the latest turn to be `"user"`.
  - Strips null bytes and enforces max `1200` characters per message.
- **Transport Hardening (`backend/index.js`)**: Uses `helmet`, `32kb` JSON body limit (`413` on oversize payloads), and origin-checked `cors` supporting `ALLOWED_ORIGIN` plus localhost / LAN subnets.
