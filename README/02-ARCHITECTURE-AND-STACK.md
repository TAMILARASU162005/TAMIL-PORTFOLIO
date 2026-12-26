# 02 — System Architecture & Tech Stack

## Technology Stack

| Layer | Technologies Used |
| --- | --- |
| **Frontend UI** | React 18, Vite 6, Tailwind CSS 3, Framer Motion 12, Lucide React |
| **Typography** | Inter, Space Grotesk, Syne, JetBrains Mono (Google Fonts) |
| **Backend API** | Node.js (ES Modules), Express 4, OpenAI Node SDK (`openai`) |
| **Security & Middleware** | `helmet`, `cors`, `express-rate-limit`, `dotenv`, custom request validation |
| **Tooling & Dev Runner** | Custom space-safe Node process runner (`scripts/dev.mjs`), Vite `/api` proxy |

---

## Complete Repository Layout

```text
TAMIL PORTFOLIO/
├── .gitignore
├── package.json                               # Unified root workspace scripts
├── README.md                                  # Quick overview & documentation index
├── README/                                    # Detailed concept & technical docs
│   ├── 01-PROJECT-CONCEPT.md
│   ├── 02-ARCHITECTURE-AND-STACK.md
│   ├── 03-PORTFOLIO-SECTIONS.md
│   ├── 04-TAMIL-AI-CHATBOT.md
│   └── 05-SETUP-AND-DEPLOYMENT.md
├── scripts/
│   └── dev.mjs                                # Launches backend (5000) & Vite (5173) safely
├── backend/
│   ├── .env                                   # Local runtime configuration (gitignored)
│   ├── .env.example                           # Safe environment template
│   ├── index.js                               # Express server, CORS, Helmet, static serving
│   ├── package.json
│   ├── data/
│   │   └── portfolioKnowledge.js              # Grounded JSON knowledge & system prompt builder
│   ├── middleware/
│   │   ├── rateLimiter.js                     # 20 requests/min rate limit on /api/chat
│   │   └── validateChat.js                    # Role, array size, and 1200-char sanitization
│   └── routes/
│       └── chat.js                            # GET /api/health & POST /api/chat (SSE/JSON)
└── frontend/
    ├── index.html                             # Title ("Tamil.WebPage"), OG meta, favicon
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js                     # Custom dark palette, fonts & shadows
    ├── vite.config.js                         # Host binding & /api proxy to port 5000
    ├── public/
    │   ├── Tamilarasu_S_Resume.pdf            # Single-page downloadable PDF resume
    │   └── images/
    │       └── tamil-avatar.png               # 3D cartoon miniature avatar (1024x1024 PNG)
    └── src/
        ├── App.jsx                            # Root layout, Ctrl+K hotkey, spotlight tracker
        ├── main.jsx
        ├── assets/
        │   ├── profile-tamilarasu.jpg         # Real portrait used in About Me
        │   └── certificates/                  # 12 verified AWS, Oracle, Deloitte & GrowAI JPGs
        ├── components/
        │   ├── CommandPalette.jsx             # Ctrl+K quick navigation & action launcher
        │   ├── Footer.jsx
        │   ├── HudScrollRail.jsx              # Top scroll progress bar & right section dots
        │   ├── Navbar.jsx                     # Top header, mobile drawer, resume/palette triggers
        │   ├── ParticleBackground.jsx         # Interactive HTML5 canvas particle constellation
        │   ├── PortraitFrame.jsx              # Hero 3D avatar frame & About real portrait frame
        │   ├── Preloader.jsx                  # 3.33s crimson planet splash preloader
        │   ├── ProjectPreviewModal.jsx        # Detail/preview modal for data analytics projects
        │   ├── ProjectVisual.jsx              # Custom UI schematics (96-seat grid, AI triage, BI)
        │   ├── ResumeModal.jsx                # Inline resume preview + open/download PDF actions
        │   ├── SectionHeader.jsx              # Editorial numbered section headers
        │   ├── TypingRoles.jsx                # Animated role typewriter
        │   └── chatbot/
        │       ├── ChatbotAvatar.jsx          # Idle floating & speaking pulse avatar widget
        │       ├── ChatHistoryDrawer.jsx      # Multi-session localStorage conversation switcher
        │       ├── ChatMessageBubble.jsx      # Markdown, clickable links, copyable code blocks
        │       ├── ChatWelcomeView.jsx        # Hub greeting, 2x2 prompt cards & status banner
        │       └── TamilAiChatbot.jsx         # Main expandable widget, SSE reader & controls
        ├── data/
        │   ├── analytics.js
        │   ├── certificates.js
        │   ├── chatbotConfig.js
        │   ├── experience.js
        │   ├── profile.js
        │   ├── projects.js
        │   └── skills.js
        ├── sections/
        │   ├── AboutSection.jsx
        │   ├── AnalyticsSection.jsx
        │   ├── CertificatesSection.jsx
        │   ├── ContactSection.jsx
        │   ├── ExperienceSection.jsx
        │   ├── HeroSection.jsx
        │   ├── ProjectsSection.jsx
        │   └── SkillsSection.jsx
        └── styles/
            └── index.css                      # Tailwind directives, glassmorphism & keyframes
```

---

## Request & Data Flow Architecture

```mermaid
sequenceDiagram
    participant U as Visitor Browser (React)
    participant V as Vite Dev Proxy (:5173)
    participant E as Express Backend (:5000)
    participant M as Security Middleware
    participant K as portfolioKnowledge.js
    participant LLM as AI Provider (Free AI / Groq / Gemini / OpenAI)

    U->>V: GET /api/health
    V->>E: Forward /api/health
    E-->>U: { ok, configured, provider, model }

    U->>V: POST /api/chat { messages, stream: true }
    V->>E: Forward /api/chat
    E->>M: chatRateLimiter (20/min) + validateChatRequest (<=1200 chars)
    M->>K: Prepend buildSystemPrompt()
    K->>LLM: chat.completions.create(stream: true)
    LLM-->>E: Delta token chunks (or 401/429 -> Free AI fallback)
    E-->>U: SSE data: {"delta":"..."} -> {"done":true}
```

### Space-Safe Cross-Platform Dev Launcher (`scripts/dev.mjs`)
Because the project directory (`D:\TAMIL PORTFOLIO`) contains a space, invoking `cmd.exe` via `shell: true` with unquoted `.cmd` scripts splits the path at the space. `scripts/dev.mjs` avoids `shell: true` completely by spawning `process.execPath` (`node`) directly with resolved script paths for both `backend/index.js` and `frontend/node_modules/vite/bin/vite.js`, and verifies both `node_modules` directories exist before starting.
