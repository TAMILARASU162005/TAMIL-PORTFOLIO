export const PORTFOLIO_KNOWLEDGE = {
  identity: {
    name: 'Tamilarasu S',
    role: 'Full Stack Developer | AI Developer',
    location: 'Salem, Tamil Nadu, India',
    education: 'B.Tech in Artificial Intelligence and Data Science (2026)',
    summary:
      'Full Stack Developer with a B.Tech in Artificial Intelligence and Data Science (2026), internship experience in REST API integration, ETL pipelines, frontend development, AI-enabled applications, and Power BI dashboards.',
  },
  contact: {
    email: 'tamilarasut58@gmail.com',
    phone: '+91 7603930301',
    linkedin: 'https://linkedin.com/in/tamil-arasu-s-64291226b',
    github: 'https://github.com/TAMILARASU162005',
  },
  skills: {
    Programming: ['Python', 'SQL', 'JavaScript', 'HTML5', 'CSS3'],
    Frontend: ['React', 'HTML5', 'CSS3', 'JavaScript'],
    BackendAndAPIs: ['Node.js', 'REST APIs', 'Python'],
    Database: ['MySQL', 'Relational Database Design'],
    AIAndDataScience: [
      'Machine Learning',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Predictive Modeling',
      'EDA',
      'ETL Pipelines',
    ],
    CloudAndDevOps: ['AWS', 'AWS Glue', 'Git', 'GitHub', 'Vercel', 'Render'],
    DataVisualization: ['Power BI', 'Excel', 'Plotly', 'Matplotlib'],
    Tools: ['Postman', 'VS Code', 'Jupyter Notebook', 'Google Colab', 'Streamlit'],
  },
  projects: [
    {
      name: 'ScreenSense 3D',
      subtitle: 'Cinema Operating System and BI Analytics Platform',
      technologies: ['Python', 'Streamlit', 'Plotly', 'Pandas', 'NumPy'],
      features: [
        'Three-portal cinema platform',
        '3D auditorium simulator',
        '96-seat visualization',
        'Occupancy heatmaps',
        'Box office forecasting',
        'Price elasticity analysis',
      ],
      liveDemo: 'https://screensense-3d-mmqht5cxlrzbwvybh8o85y.streamlit.app/',
    },
    {
      name: 'ServiceSnap AI',
      subtitle: 'AI-powered service and operations platform',
      technologies: ['React', 'JavaScript', 'Python/Node.js', 'REST APIs'],
      features: [
        'Service request management',
        'AI-powered diagnostics',
        'Asynchronous REST endpoints',
        'Live status updates',
        'Secure ticket submissions',
      ],
      liveDemo: 'https://servicesnap-ai-frontend.vercel.app/',
    },
    {
      name: 'Electric Vehicle Population Data Analysis',
      subtitle: 'EV Adoption, Regional & Category BI Intelligence',
      technologies: ['Python', 'Pandas', 'Power BI', 'Excel'],
      features: [
        'EV adoption analysis',
        'Regional analysis',
        'Vehicle category analysis',
        'Interactive Power BI dashboards',
        'Data cleaning and visualization',
      ],
      liveDemo: null,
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
