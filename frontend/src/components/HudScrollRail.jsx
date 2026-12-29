import { useState, useEffect } from 'react';

const SECTIONS = [
  { id: 'hero', code: '01', label: 'Hero' },
  { id: 'about', code: '02', label: 'About' },
  { id: 'skills', code: '03', label: 'Skills' },
  { id: 'experience', code: '04', label: 'Timeline' },
  { id: 'projects', code: '05', label: 'Projects' },
  { id: 'analytics', code: '06', label: 'Analytics' },
  { id: 'certificates', code: '07', label: 'Certificates' },
  { id: 'notes', code: '08', label: 'Notes' },
  { id: 'contact', code: '09', label: 'Contact' },
];

export default function HudScrollRail() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      setProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));

      const offset = scrollTop + 180;
      for (let i = SECTIONS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && offset >= el.offsetTop) {
          setActiveId(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Top Edge Progress Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] bg-white/[0.04]"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#FF1744] via-[#FF4569] to-[#8B5CF6] shadow-[0_0_10px_rgba(255,23,68,0.8)] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Right-Edge Futuristic HUD Section Minimap (XL screens) */}
      <aside
        aria-label="Section quick navigation"
        className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              className="group relative flex items-center gap-2.5 focus:outline-none"
            >
              <span
                className={`pointer-events-none rounded border px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase opacity-0 transition-all group-hover:opacity-100 ${
                  isActive
                    ? 'border-[#FF1744]/50 bg-[#101014]/95 text-white'
                    : 'border-white/10 bg-[#050505]/95 text-[#A1A1AA]'
                }`}
              >
                <span className="text-[#FF1744]">{sec.code}</span> {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-3 w-3 bg-[#FF1744] shadow-[0_0_12px_#FF1744]'
                    : 'h-2 w-2 bg-white/25 group-hover:bg-[#8B5CF6]'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
