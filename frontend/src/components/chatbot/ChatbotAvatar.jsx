import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';
import { CHATBOT_CONFIG } from '../../data/chatbotConfig';

export default function ChatbotAvatar({
  size = 'md',
  isSpeaking = false,
  animateIdle = true,
  className = '',
}) {
  const [imgError, setImgError] = useState(false);

  const sizeMap = {
    xs: 'h-7 w-7',
    sm: 'h-10 w-10',
    md: 'h-14 w-14',
    lg: 'h-24 w-24',
  };

  const containerSize = sizeMap[size] || sizeMap.md;

  return (
    <motion.div
      animate={
        animateIdle
          ? {
              y: isSpeaking ? [-2, 2, -2] : [-3, 3, -3],
              rotate: isSpeaking ? [-1.5, 1.5, -1.5] : [0, 0.8, 0, -0.8, 0],
            }
          : undefined
      }
      transition={{
        duration: isSpeaking ? 1.1 : 4.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${containerSize} ${className}`}
    >
      {/* Active Speaking Energy Ring inspired by Reference UI Orb */}
      {isSpeaking && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.24, 1], opacity: [0.85, 0.25, 0.85] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#FF1744] via-[#8B5CF6] to-[#FF1744] blur-sm"
        />
      )}

      {/* Subtle Neon Border Ring */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-[2px] rounded-full bg-gradient-to-tr from-[#FF1744] to-[#8B5CF6] ${
          isSpeaking ? 'opacity-100' : 'opacity-75'
        }`}
      />

      {/* Avatar Container */}
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#090910]">
        {!imgError ? (
          <img
            src={CHATBOT_CONFIG.avatarPath}
            alt="TAMIL AI miniature assistant avatar"
            onError={() => setImgError(true)}
            className="h-full w-full scale-[1.06] object-cover object-[50%_18%]"
          />
        ) : (
          <div
            title="Temporary placeholder avatar — place your 3D avatar at public/images/tamil-avatar.png"
            className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161024] to-[#050505] text-white"
          >
            <Bot className="h-1/2 w-1/2 text-[#8B5CF6]" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
