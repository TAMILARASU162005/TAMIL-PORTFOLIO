import { ArrowRight, Code2, Briefcase, Sparkles, User, Mail, Layers, RefreshCw } from 'lucide-react';
import { CHATBOT_CONFIG } from '../../data/chatbotConfig';
import ChatbotAvatar from './ChatbotAvatar';

const FEATURED_CARDS = [
  {
    title: 'Who is Tamilarasu?',
    subtitle: 'Education & Profile',
    prompt: 'Who is Tamilarasu?',
    icon: User,
    accent: 'purple',
  },
  {
    title: 'Technical Skills',
    subtitle: 'Full Stack & AI Stack',
    prompt: 'What are his technical skills?',
    icon: Code2,
    accent: 'red',
  },
  {
    title: 'ScreenSense 3D',
    subtitle: '3D Cinema BI Platform',
    prompt: 'Explain ScreenSense 3D.',
    icon: Layers,
    accent: 'purple',
  },
  {
    title: 'Internships',
    subtitle: '5 Industry Roles',
    prompt: 'What internship experience does he have?',
    icon: Briefcase,
    accent: 'red',
  },
];

export default function ChatWelcomeView({ onSelectQuestion, backendStatus, onRetryHealth }) {
  const remainingQuestions = CHATBOT_CONFIG.suggestedQuestions.filter(
    (q) => !FEATURED_CARDS.some((card) => card.prompt === q)
  );

  return (
    <div className="flex flex-col gap-3 py-0.5">
      {/* Hero Greeting Card inspired by Screen 1 of Reference UI */}
      <div className="relative overflow-hidden rounded-2xl border border-[#8B5CF6]/30 bg-gradient-to-br from-[#161026]/95 via-[#0b0a14] to-[#050507] p-3.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#8B5CF6]/20 blur-2xl"
        />
        <div className="relative z-10 flex items-center gap-3.5">
          <ChatbotAvatar size="md" animateIdle />
          <div>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-2 py-0.5 font-mono text-[9px] tracking-wider text-[#A78BFA] uppercase">
              <Sparkles className="h-2.5 w-2.5 text-[#FF1744]" />
              {CHATBOT_CONFIG.assistantName}
            </span>
            <h4 className="mt-1 font-display text-base font-bold leading-snug text-white">
              {CHATBOT_CONFIG.welcomeTitle}
            </h4>
          </div>
        </div>
        <p className="relative z-10 mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
          {CHATBOT_CONFIG.welcomeSubtitle}
        </p>

        {/* Honest Setup Warning Banner if Backend Offline or API Key Missing */}
        {backendStatus && !backendStatus.configured && (
          <div className="relative z-10 mt-3 rounded-xl border border-[#FF1744]/40 bg-[#FF1744]/10 p-2.5 text-[11px] leading-relaxed text-white/90">
            <div>
              <span className="font-semibold text-[#FF4569]">
                {backendStatus.online ? 'Configuration needed:' : 'Backend disconnected:'}
              </span>{' '}
              {backendStatus.reason}
            </div>
            {onRetryHealth && (
              <button
                type="button"
                onClick={onRetryHealth}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#101018] px-2.5 py-1 font-mono text-[10px] text-white transition-colors hover:border-[#FF1744]"
              >
                <RefreshCw className="h-3 w-3 text-[#FF1744]" />
                <span>Retry Connection</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* 2x2 Quick Prompt Cards inspired by Reference UI */}
      <div className="grid grid-cols-2 gap-2.5">
        {FEATURED_CARDS.map((card) => {
          const Icon = card.icon;
          const isRed = card.accent === 'red';
          return (
            <button
              key={card.title}
              type="button"
              onClick={() => onSelectQuestion(card.prompt)}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#101018]/90 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-[#8B5CF6]/60 hover:bg-[#171326]"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-lg border ${
                    isRed
                      ? 'border-[#FF1744]/35 bg-[#FF1744]/10 text-[#FF1744]'
                      : 'border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[#8B5CF6]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
              </div>
              <div className="mt-2.5">
                <div className="font-display text-xs font-semibold text-white">
                  {card.title}
                </div>
                <div className="font-mono text-[10px] text-[#A1A1AA]">{card.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Remaining Suggested Question Chips */}
      <div>
        <div className="mb-2 font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
          SUGGESTED QUESTIONS
        </div>
        <div className="flex flex-wrap gap-1.5">
          {remainingQuestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => onSelectQuestion(question)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0b0b12] px-3 py-1.5 text-[11px] text-white/90 transition-colors hover:border-[#FF1744]/50 hover:bg-[#FF1744]/10"
            >
              {question.includes('contact') && <Mail className="h-3 w-3 text-[#8B5CF6]" />}
              <span>{question}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
