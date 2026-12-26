# 05 — Setup, Scripts & Troubleshooting

## Prerequisites
- **Node.js** `v18+` (verified on `v22.14.0`)
- **npm** `v9+` (verified on `v10.9.2`)

---

## 1. Installation

Install dependencies for both `frontend/` and `backend/` from the project root (`D:\TAMIL PORTFOLIO`):

```powershell
npm run install:all
```

---

## 2. Environment Configuration (`backend/.env`)

Create `backend/.env` from `backend/.env.example` if it does not already exist:

```powershell
Copy-Item backend\.env.example backend\.env
```

Recommended default configuration (`backend/.env`):

```env
PORT=5000
ALLOWED_ORIGIN=http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173
AI_PROVIDER=free
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4o-mini
```

### Switching Providers Later
- **Zero-Cost Default**: Keep `AI_PROVIDER=free`—works immediately without entering a paid key.
- **Free Groq (`gsk_...`) or Google Gemini (`AIza...`) Key**: Change `AI_PROVIDER=auto` and paste your key into `OPENAI_API_KEY=`.
- **Custom Endpoint**: Optionally set `AI_BASE_URL` / `OPENAI_BASE_URL` and `AI_MODEL` / `OPENAI_MODEL`.
- **Production Frontend Separate Host**: Set `VITE_API_BASE_URL` in `frontend/.env` to your deployed backend URL (leave unset in local dev to use Vite's `/api` proxy).

---

## 3. Running & Building

### Development (Frontend + Backend Together)
```powershell
npm run dev
```
- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000`

### Individual Workspace Commands
```powershell
npm run frontend      # Start Vite dev server only
npm run backend       # Start Express server only (node index.js)
npm run backend:dev   # Start Express server in watch mode
npm run build         # Build production bundle into frontend/dist
npm run preview       # Preview production frontend build
```

### Production Single-Server Run
Build the React app first, then start Express—`backend/index.js` serves both `/api/*` and the compiled `frontend/dist` bundle on `http://localhost:5000`:
```powershell
npm run build
npm run backend
```

---

## 4. Troubleshooting Common Terminal Issues

| Issue | Cause & Fix |
| --- | --- |
| **`Port 5000 is already in use` (`EADDRINUSE`)** | Another terminal or background Node process is already running the backend. Stop that process or update `PORT` in `backend/.env`. |
| **`Dependencies are missing in frontend/ or backend/`** | Ensure your terminal is inside `D:\TAMIL PORTFOLIO` (not an uninitialized subfolder) and run `npm run install:all`. |
| **`Origin not allowed by CORS`** | Add your frontend origin URL to `ALLOWED_ORIGIN` in `backend/.env` (localhost, `127.0.0.1`, `[::1]`, and local `10.*` / `192.168.*` / `172.16–31.*` LAN IPs are allowed automatically). |
| **OpenAI `429: You have no credits remaining`** | Set `AI_PROVIDER=free` in `backend/.env` for free AI replies, or switch to a free Groq/Gemini key. |
| **Git `embedded git repository` warning** | Keep nested duplicate clone folders ignored in `.gitignore` (such as `TAMIL-PORTFOLIO/`) or remove any unused subfolder clone once no terminal is open inside it. |
