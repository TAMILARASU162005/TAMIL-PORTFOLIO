import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Cpu, Sparkles } from 'lucide-react';

const DURATION_MS = 3330;

const ASTEROIDS = [
  { left: '16%', top: '76%', size: 22, delay: 0, dx: 18, dy: -10, rot: 35 },
  { left: '22%', top: '66%', size: 14, delay: 0.2, dx: 14, dy: -8, rot: 80 },
  { left: '29%', top: '74%', size: 28, delay: 0.1, dx: 20, dy: -12, rot: 140 },
  { left: '34%', top: '58%', size: 16, delay: 0.3, dx: 15, dy: -9, rot: 15 },
  { left: '44%', top: '69%', size: 32, delay: 0.15, dx: 16, dy: -8, rot: 210 },
  { left: '54%', top: '57%', size: 15, delay: 0.25, dx: 14, dy: -10, rot: 60 },
  { left: '62%', top: '44%', size: 18, delay: 0.1, dx: 16, dy: -7, rot: 110 },
  { left: '70%', top: '34%', size: 14, delay: 0.2, dx: 14, dy: -6, rot: 45 },
  { left: '77%', top: '29%', size: 12, delay: 0.35, dx: 12, dy: -5, rot: 190 },
  { left: '12%', top: '83%', size: 18, delay: 0.05, dx: 14, dy: -8, rot: 95 },
];

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const [remainingSec, setRemainingSec] = useState('3.33');

  useEffect(() => {
    if (!visible) return undefined;

    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / DURATION_MS);
      const left = Math.max(0, (DURATION_MS - elapsed) / 1000);
      setPercent(Math.round(ratio * 100));
      setRemainingSec(left.toFixed(2));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    const hideTimer = setTimeout(() => setVisible(false), DURATION_MS);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.07 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#030305] p-5 select-none sm:p-8"
        >
          {/* Top Bar Monogram */}
          <div className="relative z-20 flex items-center justify-between">
            <div className="font-mono text-[11px] tracking-[0.28em] text-[#8B5CF6]/90 uppercase">
              <span className="text-[#FF1744]">&lt;/&gt;</span> TAMIL.WEBPAGE
            </div>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase transition-colors hover:border-[#FF1744]/60 hover:text-white"
            >
              Skip Intro →
            </button>
          </div>

          {/* Centerpiece Crimson Celestial Orb + Orbiting Debris + TAMILARASU S */}
          <div className="relative flex flex-1 items-center justify-center">
            {/* Deep Red Outer Solar Corona */}
            <motion.div
              animate={{ scale: [1, 1.06, 1], opacity: [0.75, 0.95, 0.75] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
              className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(255,23,68,0.48)_0%,rgba(190,12,42,0.28)_48%,rgba(139,92,246,0.08)_68%,transparent_76%)] blur-2xl sm:h-[480px] sm:w-[480px]"
            />

            {/* Crimson Planetary Sphere — centered dead behind typography */}
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              aria-hidden="true"
              className="pointer-events-none absolute h-[280px] w-[280px] rounded-full sm:h-[410px] sm:w-[410px]"
              style={{
                background:
                  'radial-gradient(circle at 38% 32%, #4a080f 0%, #2b0408 42%, #130204 75%, #070102 100%)',
                boxShadow:
                  '0 0 65px rgba(255, 23, 68, 0.55), inset -18px -22px 48px rgba(255, 45, 75, 0.38), inset 16px 14px 45px rgba(0, 0, 0, 0.85)',
              }}
            >
              <div
                className="absolute inset-0 rounded-full opacity-55 mix-blend-screen"
                style={{
                  background:
                    'radial-gradient(circle at 72% 78%, rgba(255, 80, 40, 0.55) 0%, transparent 35%), radial-gradient(circle at 22% 24%, rgba(255, 23, 68, 0.35) 0%, transparent 40%)',
                }}
              />
              <span className="absolute left-[10%] top-[12%] h-2.5 w-2.5 rounded-full bg-[#ff7043] shadow-[0_0_18px_#ff3d00,0_0_32px_#ff1744]" />
              <span className="absolute bottom-[6%] right-[19%] h-2 w-2 rounded-full bg-[#ff8a65] shadow-[0_0_16px_#ff3d00]" />
            </motion.div>

            {/* Drifting Asteroid Belt Fragments */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {ASTEROIDS.map((rock, idx) => (
                <motion.svg
                  key={idx}
                  viewBox="0 0 32 32"
                  initial={{ x: -10, y: 8, opacity: 0 }}
                  animate={{
                    x: [0, rock.dx, 0],
                    y: [0, rock.dy, 0],
                    opacity: [0.65, 0.95, 0.65],
                    rotate: [rock.rot, rock.rot + 25, rock.rot],
                  }}
                  transition={{
                    duration: 4.5 + idx * 0.3,
                    delay: rock.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    left: rock.left,
                    top: rock.top,
                    width: rock.size,
                    height: rock.size,
                  }}
                  className="absolute drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]"
                >
                  <polygon
                    points="6,4 20,2 29,11 26,24 14,29 3,20"
                    fill="#22191c"
                    stroke="#4a2b31"
                    strokeWidth="1"
                  />
                  <polygon points="10,7 22,5 25,14 14,16" fill="#322327" opacity="0.7" />
                </motion.svg>
              ))}
            </div>

            {/* Wide-Tracked TAMILARASU S Center Typography */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="relative z-20 flex flex-col items-center px-4 text-center"
            >
              <div className="mb-3 font-mono text-[9px] font-medium tracking-[0.34em] text-white/85 uppercase sm:text-[11px] sm:tracking-[0.44em]">
                FULL STACK <span className="text-[#FF1744]">|</span> AI DEVELOPER{' '}
                <span className="text-[#FF1744]">|</span> DATA SCIENTIST
              </div>

              <div className="font-display text-2xl font-semibold tracking-[0.3em] text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] sm:text-4xl sm:tracking-[0.44em] md:text-5xl">
                TAMILARASU <span className="text-[#FF1744]">S</span>
              </div>

              <div className="mt-5 font-mono text-[9px] tracking-[0.28em] text-white/75 uppercase sm:text-[11px] sm:tracking-[0.38em]">
                PROJECTS <span className="text-white/35">|</span> SKILLS{' '}
                <span className="text-white/35">|</span> INTERNSHIPS
              </div>

              <div className="mt-4 flex items-center gap-4 text-[#8B5CF6]/80">
                <Compass className="h-4 w-4" />
                <Cpu className="h-4 w-4 text-[#FF1744]" />
                <Sparkles className="h-4 w-4" />
              </div>
            </motion.div>
          </div>

          {/* Bottom Telemetry Corners + 9.99s Countdown & Progress */}
          <div className="relative z-20 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="font-mono text-[9px] leading-relaxed tracking-[0.16em] text-[#8B5CF6]/70 uppercase sm:text-[10px]">
              <div>INCOMING DATA //</div>
              <div>SALEM, TAMIL NADU, INDIA</div>
              <div>TAMILARASU S • B.TECH AI &amp; DS</div>
            </div>

            <div className="flex flex-col items-start gap-1.5 sm:items-end">
              <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-white/85 uppercase">
                <span className="text-[#A1A1AA]">OPENING IN {remainingSec}S</span>
                <span className="font-semibold text-[#FF1744]">{percent}%</span>
              </div>
              <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] transition-all duration-75"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
