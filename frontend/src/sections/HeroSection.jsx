import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Eye,
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import TypingRoles from '../components/TypingRoles';
import PortraitFrame from '../components/PortraitFrame';

export default function HeroSection({ onOpenResume }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const socialLinks = [
    {
      label: 'LinkedIn',
      href: PROFILE.contact.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      href: PROFILE.contact.github,
      icon: Github,
      external: true,
    },
    {
      label: 'Email',
      href: PROFILE.contact.emailHref,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      href: PROFILE.contact.phoneHref,
      icon: Phone,
      external: false,
    },
  ];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-x-hidden pt-20 pb-12 sm:pt-28 sm:pb-20"
    >
      {/* Ambient Radial Red + Purple Backdrop Glows inspired by Reference 1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[#FF1744]/[0.11] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-[440px] w-[440px] rounded-full bg-[#8B5CF6]/[0.11] blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Typography, Typing Roles, CTAs, Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            {/* Status Telemetry Pill */}
            <div className="mb-5 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-white/10 bg-[#101014]/85 px-3 py-1.5 backdrop-blur-md sm:mb-6 sm:gap-2.5 sm:rounded-full sm:px-4">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#FF1744] shadow-[0_0_8px_#FF1744]" />
              <span className="font-mono text-[10px] tracking-[0.18em] text-white uppercase sm:text-[11px] sm:tracking-[0.2em]">
                HELLO, I&apos;M
              </span>
              <span className="hidden text-white/25 sm:inline">|</span>
              <span className="inline-flex min-w-0 items-center gap-1 break-words font-mono text-[10px] tracking-wider text-[#A1A1AA] sm:text-[11px]">
                <MapPin className="h-3 w-3 shrink-0 text-[#8B5CF6]" />
                <span>{PROFILE.location}</span>
              </span>
            </div>

            {/* Wide-tracked Cinematic Name inspired by Reference 1 */}
            <h1 className="font-display text-3xl font-extrabold tracking-[0.06em] text-white uppercase sm:text-5xl sm:tracking-[0.08em] md:text-6xl xl:text-[4.15rem] xl:leading-[1.08]">
              TAMILARASU{' '}
              <span className="bg-gradient-to-r from-[#FF1744] via-[#FF4569] to-[#8B5CF6] bg-clip-text text-transparent">
                S
              </span>
            </h1>

            {/* Typing Roles Row + Static Role Chips */}
            <div className="mt-5 flex flex-col gap-3">
              <TypingRoles roles={PROFILE.roles} />

              <div className="flex flex-wrap items-center gap-2">
                {PROFILE.roles.map((role, index) => (
                  <span
                    key={role}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] tracking-wide ${
                      index % 2 === 0
                        ? 'border-[#FF1744]/30 bg-[#FF1744]/[0.07] text-white/90'
                        : 'border-[#8B5CF6]/30 bg-[#8B5CF6]/[0.07] text-white/90'
                    }`}
                  >
                    <Sparkles className="h-3 w-3 text-[#FF1744]" />
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {PROFILE.heroDescription}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_28px_rgba(255,23,68,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(255,23,68,0.45)] sm:w-auto"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101014]/90 px-5 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-[#FF1744]/60 hover:bg-[#FF1744]/10 hover:shadow-[0_0_22px_rgba(255,23,68,0.2)] sm:w-auto"
              >
                <Download className="h-4 w-4 text-[#FF1744]" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                aria-label="Preview Resume"
                title="Preview Resume"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#101014]/90 px-4 py-3.5 text-sm font-semibold text-[#A1A1AA] backdrop-blur-md transition-all duration-300 hover:border-white/35 hover:text-white sm:w-auto"
              >
                <Eye className="h-4 w-4 text-[#FF1744]" />
                <span>Preview</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-5 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/20 hover:shadow-[0_0_22px_rgba(139,92,246,0.25)] sm:w-auto"
              >
                <Mail className="h-4 w-4 text-[#8B5CF6]" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Media Icons */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <span className="mr-1 font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                CONNECT //
              </span>
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="group flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#101014]/80 text-[#A1A1AA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF1744]/60 hover:text-white hover:shadow-[0_0_18px_rgba(255,23,68,0.3)] sm:h-10 sm:w-10"
                  >
                    <Icon className="h-4 w-4 transition-colors group-hover:text-[#FF1744]" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Large Futuristic Profile Portrait Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <PortraitFrame variant="hero" />
          </motion.div>
        </div>

        {/* Bottom HUD Telemetry Strip inspired by Reference 1 corners */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA]/80 uppercase">
            <span>
              <span className="text-[#FF1744]">SYS.EDU</span> // B.Tech AI &amp; DS (2026)
            </span>
            <span>
              <span className="text-[#8B5CF6]">SYS.EXP</span> // 5 Internships
            </span>
            <span>
              <span className="text-[#FF1744]">SYS.FOCUS</span> // Full Stack • AI • BI
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About Me section"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA] uppercase transition-colors hover:text-white"
          >
            <span>Explore Profile</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-[#FF1744]" />
          </button>
        </div>
      </div>
    </section>
  );
}
