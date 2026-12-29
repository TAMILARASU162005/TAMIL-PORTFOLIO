export const TECHNICAL_NOTES = [
  {
    id: 'sleep-free-fullstack-app',
    code: 'NOTE.01',
    title: 'Building a Sleep-Free Full-Stack App with FastAPI, Supabase & UptimeRobot',
    summary:
      'How to keep free-tier Render backends responsive, connect them reliably to Supabase PostgreSQL, and avoid cold-start delays on real user flows.',
    readTime: '4 min read',
    category: 'Backend & Cloud',
    accent: 'red',
    tags: ['FastAPI', 'Supabase', 'Render', 'UptimeRobot'],
    sections: [
      {
        heading: 'Why Free-Tier Backends Feel Slow',
        body: 'Free-tier hosting containers automatically spin down after a period of inactivity. On the next user request, cold-start boot time can stretch from milliseconds into tens of seconds — hurting UX for movie lookups and scheduled Web Push reminders.',
      },
      {
        heading: 'Lightweight Health Endpoint Pattern',
        body: 'Expose a minimal `/api/health` endpoint that confirms the process is alive without hitting heavy database queries. Point UptimeRobot to ping it every 5 minutes so the service stays warm.',
      },
      {
        heading: 'Stateless API + Managed PostgreSQL',
        body: 'Store all relational state in Supabase PostgreSQL instead of local container memory. Even if a Render instance restarts or redeploys, synced movie data and reminder records remain intact.',
      },
    ],
    codeTitle: 'FastAPI health & CORS setup',
    codeSnippet: `from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://care-seat-ai.vercel.app"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {"ok": True, "service": "api-online"}`,
  },
  {
    id: 'react-vite-installable-pwa',
    code: 'NOTE.02',
    title: 'Turning a React/Vite Portfolio into an Installable Mobile PWA',
    summary:
      'The exact checklist to upgrade a standard React + Vite web app into a standalone dark-mode mobile app with custom icons, Service Worker, and native bottom navigation.',
    readTime: '3 min read',
    category: 'Frontend & PWA',
    accent: 'purple',
    tags: ['React', 'Vite', 'PWA', 'Service Worker'],
    sections: [
      {
        heading: 'Proper Manifest & Maskable Icons',
        body: 'Browsers drop back to generic shortcut icons if your manifest lacks 192×192 and 512×512 PNGs or omits `display: "standalone"`. Adding opaque dark-mode icons with `"purpose": "any maskable"` ensures clean adaptive framing on Android and iOS.',
      },
      {
        heading: 'Network-First Service Worker',
        body: 'For portfolios that ship frequent updates, a network-first Service Worker keeps users on the newest build whenever online while gracefully falling back to the cached shell if the connection drops.',
      },
      {
        heading: 'Mobile-Only App Ergonomics',
        body: 'Pairing an `md:hidden` bottom navigation bar with safe-area bottom padding (`env(safe-area-inset-bottom)`) and `16px` form inputs delivers a native app feel without altering the desktop layout.',
      },
    ],
    codeTitle: 'Registering /sw.js only in production',
    codeSnippet: `if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Skip silently if blocked or unsupported
    });
  });
}`,
  },
  {
    id: 'serverless-forms-and-scoped-ai',
    code: 'NOTE.03',
    title: 'Integrating Serverless Contact Forms & Scoped AI Assistants in Production',
    summary:
      'Shipping reliable inquiry emails via Web3Forms alongside a grounded, rate-limited Express AI assistant configured cleanly across Vercel and Render.',
    readTime: '5 min read',
    category: 'Full Stack & AI',
    accent: 'red',
    tags: ['Web3Forms', 'Express', 'SSE', 'CORS'],
    sections: [
      {
        heading: 'Zero-Maintenance Inquiry Delivery',
        body: 'Instead of maintaining SMTP credentials and spam traps on a custom backend, posting validated form JSON directly to `https://api.web3forms.com/submit` keeps contact delivery reliable with loading, success, and error feedback.',
      },
      {
        heading: 'Environment-Based API URLs',
        body: 'Hardcoding `localhost:5000` breaks as soon as the frontend deploys to Vercel. Read `import.meta.env.VITE_API_URL`, strip trailing slashes to prevent `//api/...` bugs, and whitelist exact production origins in Express CORS.',
      },
      {
        heading: 'Grounding the AI Assistant',
        body: 'Pass a strict JSON knowledge object (`portfolioKnowledge.js`) inside the system prompt and enforce input validation plus per-IP rate limiting so recruiter Q&A stays factual, fast, and abuse-resistant.',
      },
    ],
    codeTitle: 'Safe API URL builder without double slashes',
    codeSnippet: `const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\\/+$/, '');

function buildApiUrl(base, endpoint) {
  return \`\${base.replace(/\\/+$/, '')}/\${endpoint.replace(/^\\/+/, '')}\`;
}`,
  },
];
