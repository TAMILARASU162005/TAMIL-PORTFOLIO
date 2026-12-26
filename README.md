# Tamil.WebPage — Tamilarasu S Portfolio & TAMIL AI

Personal developer portfolio web application for **Tamilarasu S** (Full Stack Developer & AI Developer, B.Tech in Artificial Intelligence and Data Science — Class of 2026), built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and an **Express.js** backend powering the **TAMIL AI** portfolio assistant.

---

## Full Project Documentation (`README/`)

Explore the complete concept and technical guides inside the [`README/`](./README/) folder:

| Document | Contents |
| --- | --- |
| [01 — Project Concept & Design Vision](./README/01-PROJECT-CONCEPT.md) | Vision, dark futuristic palette, visual identity, user journey & honest fallback rules |
| [02 — System Architecture & Tech Stack](./README/02-ARCHITECTURE-AND-STACK.md) | Tech stack, annotated repository tree, SSE request flow & space-safe dev launcher |
| [03 — Portfolio Sections & Components](./README/03-PORTFOLIO-SECTIONS.md) | Global utilities (`Preloader`, `Ctrl+K` palette, `ResumeModal`) and sections `01`–`08` |
| [04 — TAMIL AI Chatbot & Security](./README/04-TAMIL-AI-CHATBOT.md) | Grounded knowledge prompt, `/api/health` & `/api/chat`, Free AI routing & rate limiting |
| [05 — Setup, Scripts & Troubleshooting](./README/05-SETUP-AND-DEPLOYMENT.md) | Installation, `.env` configuration, dev/prod scripts & common terminal fixes |

---

## Key Features

### Frontend (`frontend/`)
- **Cinematic Splash Intro (`Preloader`)** — 3.33-second glowing crimson planet entrance with live countdown and `Skip Intro` control.
- **8 Portfolio Sections**:
  - **Hero** (`HeroSection`) — 3D miniature cartoon avatar (`tamil-avatar.png`), typing role animation, quick actions, and resume preview trigger.
  - **About Me** (`AboutSection`) — Real portrait with neon-red halo, core technical domains, and 4 highlight cards.
  - **Technical Skills** (`SkillsSection`) — Filterable 8-category dashboard across Programming, Frontend, Backend & APIs, Database, AI & Data Science, Cloud & DevOps, Data Visualization, and Tools.
  - **Internship Timeline** (`ExperienceSection`) — 5 industry internships (`Trekato`, `GrowAI`, `Revamp Academy`, `Robomiracle Technologies Pvt. Ltd.`, `Magic Bus Pvt. Ltd.`).
  - **Featured Projects** (`ProjectsSection`) — Interactive previews and demos for `ScreenSense 3D`, `ServiceSnap AI`, and `Electric Vehicle Population Data Analysis`.
  - **AI & Data Analytics** (`AnalyticsSection`) — Illustrative architectural visualizations covering ML, predictive analytics, BI, ETL, AI flows, and REST APIs.
  - **Certificates & Credentials** (`CertificatesSection`) — 12 verified AWS, Oracle Cloud, Deloitte (Forage), and GrowAI certificates with category filters and high-resolution lightbox view.
  - **Contact** (`ContactSection`) — Direct contact links with one-click copy and a validated `mailto:` message composer.
- **Developer Command Palette (`Ctrl + K` / `Cmd + K`)** — Quick keyboard navigation across sections, resume actions, TAMIL AI launch, and contact copying.
- **Inline Resume Viewer (`ResumeModal`)** — Structured resume preview plus direct open/download for `Tamilarasu_S_Resume.pdf`.
- **TAMIL AI Chatbot (`TamilAiChatbot`)** — Floating/expandable AI assistant with Server-Sent Events (SSE) token streaming, suggested prompts, Markdown/code-block formatting, and persistent chat sessions in `localStorage`.

### Backend (`backend/`)
- **REST & Streaming API (`GET /api/health`, `POST /api/chat`)**:
  - Grounded strictly in `backend/data/portfolioKnowledge.js`.
  - Supports SSE token streaming (`stream: true`, default) and JSON fallback (`stream: false`).
  - Request validation (`validateChatRequest`: max 20 turns, max 1200 characters per message) and rate limiting (`20` requests/minute per IP).
  - Secured with `helmet` and CORS checks for localhost/LAN origins.
- **Flexible Zero-Cost AI Provider Routing**:
  - Works out of the box with `AI_PROVIDER=free` (zero paid credits required).
  - Auto-detects **Groq** (`gsk_...`), **Google Gemini** (`AIza...`), **OpenRouter** (`sk-or-...`), **OpenAI** (`sk-...`), or custom `OPENAI_BASE_URL` / `AI_BASE_URL`.
- **Static Production Serving**:
  - Serves `frontend/dist` automatically when built (unless `SERVE_STATIC=false`).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 6, Tailwind CSS 3, Framer Motion, Lucide React |
| **Backend** | Node.js (ESM), Express 4, OpenAI Node SDK, Helmet, CORS, Express Rate Limit, dotenv |

---

## Project Structure

```text
TAMIL-PORTFOLIO/
├── package.json                  # Root workspace scripts (dev, build, install:all)
├── scripts/
│   └── dev.mjs                   # Starts backend (5000) & Vite frontend (5173) together
├── backend/
│   ├── index.js                  # Express server entry point & static dist serving
│   ├── .env.example              # Sample backend environment configuration
│   ├── data/
│   │   └── portfolioKnowledge.js # Grounded system knowledge for TAMIL AI
│   ├── middleware/
│   │   ├── rateLimiter.js        # 20 req/min rate limiter for /api/chat
│   │   └── validateChat.js       # Request schema & length validation
│   └── routes/
│       └── chat.js               # GET /api/health & POST /api/chat
└── frontend/
    ├── index.html
    ├── vite.config.js            # Dev/preview server & /api proxy to port 5000
    ├── tailwind.config.js
    ├── public/
    │   ├── images/tamil-avatar.png
    │   └── Tamilarasu_S_Resume.pdf
    └── src/
        ├── App.jsx
        ├── components/           # Navbar, Preloader, CommandPalette, ResumeModal, chatbot/
        ├── data/                 # profile, skills, experience, projects, certificates, etc.
        ├── sections/             # 8 portfolio sections
        ├── assets/               # Profile photo & 12 certificate images
        └── styles/
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm**

### 1. Clone & Install Dependencies

```powershell
git clone https://github.com/TAMILARASU162005/TAMIL-PORTFOLIO.git
cd TAMIL-PORTFOLIO
npm run install:all
```

### 2. Configure Environment Variables

Copy `backend/.env.example` to `backend/.env`:

```powershell
Copy-Item backend\.env.example backend\.env
```

Default `backend/.env`:

```env
PORT=5000
ALLOWED_ORIGIN=http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173
AI_PROVIDER=free
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4o-mini
```

### 3. Run Frontend & Backend Together

```powershell
npm run dev
```

- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000`

### Available Scripts

| Script | Description |
| --- | --- |
| `npm run install:all` | Install dependencies for both `frontend` and `backend` |
| `npm run dev` | Start backend (`5000`) and frontend (`5173`) concurrently |
| `npm run frontend` | Start Vite frontend dev server |
| `npm run backend` | Start Express backend (`node index.js`) |
| `npm run backend:dev` | Start Express backend in watch mode (`node --watch index.js`) |
| `npm run build` | Build production frontend assets into `frontend/dist` |
| `npm run preview` | Preview the production frontend build locally |

---

## API Reference

### `GET /api/health`
Returns backend readiness and active AI provider status:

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

### `POST /api/chat`
Sends a conversation window to **TAMIL AI** (supports streaming SSE when `stream: true`, or single JSON response when `stream: false`):

```json
{
  "messages": [
    { "role": "user", "content": "Tell me about Tamilarasu's projects." }
  ],
  "stream": true
}
```

---

## Contact

- **Tamilarasu S** — Salem, Tamil Nadu, India
- **Email**: [tamilarasut58@gmail.com](mailto:tamilarasut58@gmail.com)
- **LinkedIn**: [linkedin.com/in/tamil-arasu-s-64291226b](https://linkedin.com/in/tamil-arasu-s-64291226b)
- **GitHub**: [github.com/TAMILARASU162005](https://github.com/TAMILARASU162005)
