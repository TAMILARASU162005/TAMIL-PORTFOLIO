import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Command } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { label: 'About', href: '#about', code: '02' },
  { label: 'Skills', href: '#skills', code: '03' },
  { label: 'Experience', href: '#experience', code: '04' },
  { label: 'Projects', href: '#projects', code: '05' },
  { label: 'AI & Analytics', href: '#analytics', code: '06' },
  { label: 'Certificates', href: '#certificates', code: '07' },
  { label: 'Notes', href: '#notes', code: '08' },
  { label: 'Contact', href: '#contact', code: '09' },
];

export default function Navbar({ onOpenPalette, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'analytics', 'certificates', 'notes', 'contact'];
      const offset = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sections[i]);
        if (el && offset >= el.offsetTop) {
          setActiveHref(`#${sections[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050505]/85 backdrop-blur-xl border-b border-white/[0.08] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* 3D Cartoon Avatar Logo next to Site Name */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="group flex min-w-0 items-center gap-2 sm:gap-3 focus:outline-none"
        >
          <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#FF1744]/60 bg-[#101014] shadow-[0_0_18px_rgba(255,23,68,0.28)] transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
            <img
              src="/images/tamil-avatar.png"
              alt="Tamilarasu S 3D Cartoon Avatar"
              className="h-full w-full scale-[1.08] object-cover object-[50%_18%]"
            />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-xs font-bold tracking-[0.14em] text-white uppercase sm:text-sm sm:tracking-[0.22em]">
              TAMILARASU <span className="text-[#FF1744]">S</span>
            </span>
            <span className="truncate font-mono text-[9px] tracking-[0.14em] text-[#A1A1AA] uppercase sm:text-[10px] sm:tracking-[0.18em]">
              /// 2026 PORTFOLIO
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#101014]/75 px-3 py-1.5 backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-[#FF1744]/40 bg-gradient-to-r from-[#FF1744]/20 to-[#8B5CF6]/20"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                  <span className="font-mono text-[10px] text-[#FF1744]">{item.code}</span>
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Command Palette + Resume CTA + Mobile Compact Download */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            title="Quick Command Palette (Ctrl + K)"
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#101014]/85 px-2.5 py-2 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
          >
            <Command className="h-3.5 w-3.5 text-[#8B5CF6]" />
            <span>Ctrl K</span>
          </button>

          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            aria-label="Download Resume"
            className="inline-flex md:hidden min-h-[40px] items-center gap-1.5 rounded-lg border border-[#FF1744]/45 bg-[#FF1744]/10 px-3 py-2 text-[11px] font-semibold tracking-wider text-white uppercase transition-all active:scale-95 hover:border-[#FF1744] hover:bg-[#FF1744]/20"
          >
            <Download className="h-3.5 w-3.5 text-[#FF1744]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden md:inline-flex items-center gap-2 rounded-lg border border-[#FF1744]/45 bg-[#FF1744]/10 px-3.5 py-2 text-xs font-semibold tracking-wider text-white uppercase transition-all hover:border-[#FF1744] hover:bg-[#FF1744]/20 hover:shadow-[0_0_20px_rgba(255,23,68,0.3)]"
          >
            <Download className="h-3.5 w-3.5 text-[#FF1744]" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="hidden md:inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#101014]/90 text-white transition-colors hover:border-[#FF1744]/50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b border-white/10 bg-[#050505]/95 backdrop-blur-2xl"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-[#FF1744]/35 bg-[#FF1744]/10 text-white'
                        : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#FF1744]">{item.code}</span>
                  </a>
                );
              })}
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] px-4 py-3 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
