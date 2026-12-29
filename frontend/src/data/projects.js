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
  },
];
