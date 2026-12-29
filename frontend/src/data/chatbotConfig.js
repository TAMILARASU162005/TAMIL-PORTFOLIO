const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/+$/, '');

export const CHATBOT_CONFIG = {
  assistantName: 'TAMIL AI',
  assistantRole: 'Personal AI Portfolio Assistant',
  avatarPath: '/images/tamil-avatar.png',
  apiBaseUrl: API_BASE_URL,
  maxMessageLength: 1200,
  welcomeTitle: 'Smart Help, Instantly for You',
  welcomeSubtitle:
    "Hi there! I'm TAMIL AI, Tamilarasu's portfolio assistant. Ask me about his full-stack engineering, AI projects, internships, or certifications.",
  suggestedQuestions: [
    'Who is Tamilarasu?',
    'What are his technical skills?',
    'Tell me about his projects.',
    'Explain CareSeat AI.',
    "What is Nimmi's Page?",
    'What internship experience does he have?',
    'How can I contact him?',
  ],
};
