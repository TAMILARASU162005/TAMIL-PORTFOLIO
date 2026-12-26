export const CHATBOT_CONFIG = {
  assistantName: 'TAMIL AI',
  assistantRole: 'Personal AI Portfolio Assistant',
  avatarPath: '/images/tamil-avatar.png',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  maxMessageLength: 1200,
  welcomeTitle: 'Smart Help, Instantly for You',
  welcomeSubtitle:
    "Hi there! I'm TAMIL AI, Tamilarasu's portfolio assistant. Ask me about his full-stack engineering, AI projects, internships, or certifications.",
  suggestedQuestions: [
    'Who is Tamilarasu?',
    'What are his technical skills?',
    'Tell me about his projects.',
    'Explain ScreenSense 3D.',
    'What is ServiceSnap AI?',
    'What internship experience does he have?',
    'How can I contact him?',
  ],
};
