export const PROJECTS = [
  {
    id: 'careseat-ai',
    code: 'PRJ.01',
    title: 'CareSeat AI – Smart Cinema Seat Platform',
    subtitle: 'Full-Stack Cinema Web Application & Seat Platform',
    description:
      'Built and deployed a full-stack cinema web application with automated movie syncing and Coimbatore multiplex theatre layouts. Developed scalable FastAPI backend services on Render connected to Supabase PostgreSQL, redirecting seat selections directly to BookMyShow without storing payment details.',
    technologies: ['Python', 'FastAPI', 'Supabase PostgreSQL', 'React', 'Vercel', 'Render'],
    features: [
      'Automated movie syncing',
      'Coimbatore multiplex theatre layouts',
      'Scalable FastAPI backend on Render',
      'Supabase PostgreSQL integration',
      'Direct BookMyShow seat redirection',
      'No payment details stored',
    ],
    liveDemo: 'https://care-seat-ai.vercel.app',
    githubProfileUrl: 'https://github.com/TAMILARASU162005',
    visualType: 'careseat',
    accent: 'red',
    caseStudy: {
      problem:
        'Moviegoers in Coimbatore had to bounce between multiple platforms to inspect multiplex seat layouts and show timings, while building custom ticket checkout introduces unnecessary payment security and compliance overhead.',
      solution:
        'Built a unified full-stack cinema web app that automates movie syncing, visualizes Coimbatore multiplex theatre layouts, and redirects selected seats straight to BookMyShow without storing any payment information.',
      architecture: [
        { label: 'React Frontend', sub: 'Vercel CDN' },
        { label: 'FastAPI Service', sub: 'Render API' },
        { label: 'Supabase PostgreSQL', sub: 'Synced Data' },
        { label: 'BookMyShow Redirect', sub: 'Zero Payment Storage' },
      ],
      challenges: [
        {
          challenge: 'Keeping movie listings and theatre layouts consistent across deployments.',
          solution: 'Automated backend syncing jobs powered by FastAPI services reading and writing structured records in Supabase PostgreSQL.',
        },
        {
          challenge: 'Supporting real-world seat selection UX without handling sensitive card or UPI data.',
          solution: 'Designed a direct redirect handoff to BookMyShow once users pick their preferred seats, keeping the app fast and privacy-safe.',
        },
      ],
    },
  },
  {
    id: 'nimmis-page',
    code: 'PRJ.02',
    title: "Nimmi's Page – Real-Time Reminder PWA",
    subtitle: 'Progressive Web App & Real-Time Web Push Reminders',
    description:
      'Built and deployed a Progressive Web App (PWA) featuring auto-scrolling photo memories and real-time Web Push notification reminders. Integrated Supabase for backend storage and configured UptimeRobot keep-alive monitoring to maintain continuous uptime.',
    technologies: ['Node.js', 'React', 'Supabase', 'Web Push API', 'UptimeRobot'],
    features: [
      'Progressive Web App (PWA)',
      'Auto-scrolling photo memories',
      'Real-time Web Push notification reminders',
      'Supabase backend storage',
      'UptimeRobot keep-alive monitoring',
    ],
    liveDemo: 'https://nimmi-page.vercel.app',
    githubProfileUrl: 'https://github.com/TAMILARASU162005',
    visualType: 'nimmi',
    accent: 'purple',
    caseStudy: {
      problem:
        'Web-based reminder tools often feel disconnected from native mobile apps, miss background notification delivery when tabs are closed, and suffer from cold-start sleep delays on free-tier hosting.',
      solution:
        'Engineered an installable Progressive Web App combining an auto-scrolling photo memories gallery with real-time Web Push API notifications, backed by Supabase storage and kept awake continuously with UptimeRobot.',
      architecture: [
        { label: 'React PWA Shell', sub: 'Installable UI' },
        { label: 'Node.js Backend', sub: 'Push Scheduler' },
        { label: 'Web Push API', sub: 'Real-Time Alerts' },
        { label: 'Supabase + UptimeRobot', sub: 'Storage & Keep-Alive' },
      ],
      challenges: [
        {
          challenge: 'Delivering timely reminder alerts even when the app is closed on mobile devices.',
          solution: 'Implemented the browser Web Push API with Node.js push dispatching so reminders arrive as native-style notifications.',
        },
        {
          challenge: 'Preventing free-tier backend services from sleeping and delaying scheduled pushes.',
          solution: 'Configured UptimeRobot keep-alive monitoring to ping the backend continuously and maintain reliable uptime.',
        },
      ],
    },
  },
  {
    id: 'tamil-portfolio',
    code: 'PRJ.03',
    title: 'TAMIL-PORTFOLIO',
    subtitle: 'Full Stack Developer Portfolio & AI Assistant',
    description:
      'Responsive dark-mode developer portfolio built as an installable Progressive Web App (PWA) with a native mobile bottom navigation bar, an integrated Express-powered AI portfolio assistant (TAMIL AI), and serverless email inquiry delivery via Web3Forms.',
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Web3Forms API',
      'PWA',
      'Vercel',
      'Render',
    ],
    features: [
      'Mobile-first PWA with custom app icons, service worker, and glassmorphism UI.',
      'Integrated AI chatbot backend deployed on Render to answer recruiter queries about skills, experience, and projects.',
      'Serverless contact form using Web3Forms API plus direct phone, email, and resume download actions.',
    ],
    liveDemo: 'https://tamil-portfolio-gules.vercel.app',
    githubProfileUrl: 'https://github.com/TAMILARASU162005',
    visualType: 'portfolio',
    accent: 'red',
    caseStudy: {
      problem:
        'Static portfolios often force recruiters to hunt through dense pages and PDFs for project context, fail to feel native on phones, and break when contact forms rely on heavy custom mail servers.',
      solution:
        'Built an installable dark-mode PWA with a mobile bottom nav bar, paired with a grounded Express AI assistant (TAMIL AI) streaming answers from Render and a zero-backend Web3Forms inquiry pipeline.',
      architecture: [
        { label: 'React + Vite PWA', sub: 'Vercel Hosting' },
        { label: 'Express AI API', sub: 'Render SSE Stream' },
        { label: 'Web3Forms API', sub: 'Serverless Email' },
        { label: 'GitHub REST API', sub: 'Live Stats' },
      ],
      challenges: [
        {
          challenge: 'Keeping AI assistant answers strictly factual without hallucinating unlisted metrics or URLs.',
          solution: 'Grounded every `/api/chat` call in a structured `portfolioKnowledge.js` system prompt with validation and rate limiting.',
        },
        {
          challenge: 'Making the site install like a real mobile app without altering the desktop experience.',
          solution: 'Added opaque maskable TS monogram icons, a network-first Service Worker, `manifest.json`, and an `md:hidden` native-style bottom navigation bar.',
        },
      ],
    },
  },
];
