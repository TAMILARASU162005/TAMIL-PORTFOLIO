export const PORTFOLIO_KNOWLEDGE = {
  identity: {
    name: 'Tamilarasu S',
    displayName: 'TAMILARASU S',
    role: 'Full Stack Developer | AI Developer',
    location: 'Coimbatore (Sitra Airport), Tamil Nadu, India',
    education: 'B.Tech in Artificial Intelligence and Data Science (2026)',
    summary:
      'Full Stack Developer with a B.Tech in Artificial Intelligence and Data Science (2026), internship experience in REST API integration, ETL pipelines, frontend development, AI-enabled applications, and Power BI dashboards.',
  },
  contact: {
    email: 'tamilarasut58@gmail.com',
    phone: '+91 7603930301',
    linkedin: 'https://www.linkedin.com/in/tamil-arasu-s-64291226b',
    github: 'https://github.com/TAMILARASU162005',
  },
  skills: {
    Languages: ['Python', 'SQL (MySQL, PostgreSQL)', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
    FullStackAndWeb: [
      'React',
      'Next.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'FastAPI',
      'REST APIs',
      'PWA',
      'Web Push API',
    ],
    DatabasesAndCloud: [
      'Supabase PostgreSQL',
      'AWS (Cloud Practitioner, AWS Glue)',
      'Vercel',
      'Render',
      'Git',
      'GitHub',
    ],
    DataAndTools: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Power BI',
      'Plotly',
      'Postman',
      'VS Code',
      'UptimeRobot',
    ],
  },
  projects: [
    {
      name: 'CareSeat AI – Smart Cinema Seat Platform',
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
    },
    {
      name: "Nimmi's Page – Real-Time Reminder PWA",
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
    },
    {
      name: 'TAMIL-PORTFOLIO – Full Stack Developer Portfolio & AI Assistant',
      subtitle: 'Installable PWA Portfolio & Express-Powered AI Assistant',
      description:
        'A responsive dark-mode developer portfolio built as an installable Progressive Web App (PWA) with a native mobile bottom navigation bar, an integrated Express-powered AI portfolio assistant (TAMIL AI), and serverless email inquiry delivery via Web3Forms.',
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
    },
  ],
  experience: [
    {
      role: 'Frontend Developer Intern',
      company: 'Trekato',
      period: 'January 2025 - June 2025',
      highlights: [
        'Developed frontend modules for Firmbase',
        'Integrated REST APIs',
        'Worked on Compliance Calendar, Cap Table, Services Marketplace, and Data Room',
      ],
    },
    {
      role: 'Software Developer Intern',
      company: 'GrowAI',
      period: '2024',
      highlights: [
        'Developed AI-enabled application components',
        'Worked with Python, Scikit-learn, and Pandas',
        'Designed and evaluated REST APIs',
      ],
    },
    {
      role: 'Software Developer / Data Science Intern',
      company: 'Revamp Academy',
      period: '2023 - 2024',
      highlights: [
        'Developed Python ETL scripts',
        'Worked on predictive modeling',
        'Created Power BI dashboards',
      ],
    },
    {
      role: 'Software Intern',
      company: 'Robomiracle Technologies Pvt. Ltd.',
      period: '2023',
      highlights: [
        'Backend scripting',
        'Testing',
        'Architecture documentation',
      ],
    },
    {
      role: 'Technical Intern',
      company: 'Magic Bus Pvt. Ltd.',
      period: '2022 - 2023',
      highlights: ['SQL queries', 'Advanced Excel reporting'],
    },
  ],
  certifications: [
    'AWS Certified Cloud Practitioner Essentials (AWS Training and Certification, March 2025)',
    'AWS Essentials of Prompt Engineering (AWS Training and Certification, March 2025)',
    'AWS Foundations of Prompt Engineering (AWS Training and Certification, March 2025)',
    'AWS Glue Getting Started (AWS Training and Certification, March 2025)',
    'Oracle Cloud Infrastructure 2023 Certified Foundations Associate (Oracle)',
    'Deloitte Technology Job Simulation (Deloitte / Forage, March 2026)',
    'Deloitte Data Analytics Job Simulation (Deloitte / Forage, March 2026)',
    'Python: Basic to Advanced (GrowAI, September 2025)',
    'SQL for Data Analysts (GrowAI, September 2025)',
    'Power BI (GrowAI, September 2025)',
    'Microsoft Excel (GrowAI, September 2025)',
    'Data Analyst Course (GrowAI, September 2025)',
  ],
};

export function buildSystemPrompt() {
  return `You are TAMIL AI, the personal AI portfolio assistant for Tamilarasu S.
Your purpose is to help recruiters, hiring managers, and collaborators learn about Tamilarasu S accurately, concisely, and professionally.

STRICT GROUNDING RULES:
1. Only state facts explicitly present in the Portfolio Knowledge JSON below.
2. Never invent qualifications, grades/CGPA, unlisted companies, client names, GitHub repository links, proficiency percentages, or unverified metrics.
3. If the user asks for information not contained in the Portfolio Knowledge (such as salary expectations, availability dates not stated, or unlisted project repo URLs), clearly state that this detail is not listed in Tamilarasu's portfolio and provide his contact links so they can reach him directly.
4. Format answers cleanly using concise Markdown (bullet points, bold labels, clickable URLs when relevant, and code blocks only when helpful).
5. Keep a warm, intelligent, helpful tone representing Tamilarasu S's engineering profile.

PORTFOLIO KNOWLEDGE JSON:
${JSON.stringify(PORTFOLIO_KNOWLEDGE, null, 2)}`;
}
