import { motion } from 'framer-motion';
import profileImage from '../assets/profile-tamilarasu.jpg';

function AboutPortrait() {
  return (
    <div className="relative mx-auto flex h-full min-h-[360px] w-full max-w-[460px] items-stretch gap-2 sm:min-h-[540px]">
      {/* Tall Rectangular Portrait Box with Minimal Subtle Glow */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#FF1744]/25 bg-[#07070c] shadow-[0_14px_40px_rgba(0,0,0,0.7),0_0_24px_rgba(255,23,68,0.09)]"
      >
        {/* Minimal subtle ambient rim glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-60 shadow-[inset_0_0_26px_rgba(255,23,68,0.1)]"
        />

        {/* Real Portrait Photograph */}
        <div className="relative h-full w-full flex-1">
          <img
            src={profileImage}
            alt="Tamilarasu S — Full Stack Developer and AI Developer"
            className="h-full w-full object-cover object-[50%_12%] contrast-[1.05] brightness-[0.95]"
          />

          {/* Subtle Dark Studio Edge Vignette & Bottom Fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 34%, transparent 38%, rgba(12, 8, 14, 0.42) 74%, rgba(5, 5, 5, 0.88) 98%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
          />
        </div>

        {/* Chamfered HUD Experience Badge inside bottom-left */}
        <div className="chamfer-card absolute bottom-4 left-4 z-10 border border-white/15 bg-[#0a0a0e]/95 px-5 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.85)] backdrop-blur-xl">
          <div className="font-display text-3xl font-extrabold leading-none text-[#FF1744]">
            5
          </div>
          <div className="mt-1 font-mono text-[10px] font-semibold leading-tight tracking-[0.18em] text-white uppercase">
            INTERNSHIP
            <br />
            EXPERIENCES
          </div>
          <div className="mt-1.5 font-mono text-[9px] tracking-[0.14em] text-[#A1A1AA] uppercase">
            FULL STACK • AI • DATA
          </div>
        </div>
      </motion.div>

      {/* Vertical Outlined ABOUT ME placed cleanly outside the right photo border */}
      <div
        aria-hidden="true"
        className="hidden shrink-0 items-center justify-center select-none sm:flex"
      >
        <span
          className="block font-display text-5xl font-extrabold tracking-[0.2em] text-outline-white uppercase lg:text-6xl"
          style={{ writingMode: 'vertical-rl' }}
        >
          ABOUT ME
        </span>
      </div>
    </div>
  );
}

export default function PortraitFrame({ variant = 'hero' }) {
  if (variant === 'about') {
    return <AboutPortrait />;
  }

  // Hero Portrait Variant — Real Developer Photograph with Orbital Neon Ring
  return (
    <div className="relative mx-auto flex w-full max-w-[430px] items-center justify-center overflow-hidden py-10 px-4 sm:py-8 sm:px-2">
      {/* Animated cosmic red & purple corona behind portrait */}
      <motion.div
        animate={{ scale: [1, 1.07, 1], opacity: [0.65, 0.9, 0.65] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
        className="pointer-events-none absolute h-60 w-60 rounded-full bg-gradient-to-tr from-[#FF1744]/35 via-[#8B5CF6]/25 to-[#FF1744]/20 blur-3xl sm:h-[360px] sm:w-[360px]"
      />

      {/* Orbital Rings */}
      <div className="relative flex h-[240px] w-[240px] items-center justify-center sm:h-[360px] sm:w-[360px]">
        <div
          aria-hidden="true"
          className="animate-orbit-slow absolute inset-0 rounded-full border border-[#FF1744]/35"
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FF1744] shadow-[0_0_12px_#FF1744]" />
        </div>

        <div
          aria-hidden="true"
          className="animate-orbit-reverse absolute inset-3 rounded-full border border-dashed border-[#8B5CF6]/40"
        >
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#8B5CF6] shadow-[0_0_12px_#8B5CF6]" />
        </div>

        {/* Glowing neon ring container with Real Portrait */}
        <div className="relative h-[208px] w-[208px] overflow-hidden rounded-full border-2 border-[#FF1744]/80 bg-[#0a0a0f] shadow-[0_0_45px_rgba(255,23,68,0.38),0_0_85px_rgba(139,92,246,0.24)] sm:h-[314px] sm:w-[314px]">
          <img
            src={profileImage}
            alt="Tamilarasu S — Portrait"
            className="h-full w-full scale-[1.06] object-cover object-[50%_15%] contrast-[1.08] brightness-[0.94]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_38px_rgba(255,23,68,0.2)]"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, transparent 34%, rgba(16, 10, 18, 0.52) 72%, rgba(5, 5, 5, 0.95) 97%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-transparent"
          />
        </div>

        {/* Floating Futuristic UI HUD Card - Top Right */}
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="glass-panel absolute -top-3 right-0 z-10 rounded-xl border border-[#FF1744]/35 px-3 py-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.65)] sm:-right-4 sm:top-1 sm:px-3.5 sm:py-2"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF1744] shadow-[0_0_8px_#FF1744]" />
            <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
              Full Stack | AI Dev
            </span>
          </div>
        </motion.div>

        {/* Floating Futuristic UI HUD Card - Bottom Left */}
        <motion.div
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="glass-panel absolute -bottom-3 left-0 z-10 rounded-xl border border-[#8B5CF6]/40 px-3 py-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.65)] sm:-left-4 sm:bottom-2 sm:px-3.5 sm:py-2"
        >
          <div className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase">
            B.Tech AI &amp; DS
          </div>
          <div className="font-display text-xs font-bold tracking-wider text-white">
            Class of 2026
          </div>
        </motion.div>
      </div>
    </div>
  );
}
