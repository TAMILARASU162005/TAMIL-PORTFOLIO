import { motion } from 'framer-motion';
import {
  GraduationCap,
  Briefcase,
  Layers,
  Cloud,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeader from '../components/SectionHeader';
import PortraitFrame from '../components/PortraitFrame';

const HIGHLIGHT_ICONS = {
  GraduationCap,
  Briefcase,
  Layers,
  Cloud,
};

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="GET TO KNOW"
          sectionIndex="02"
          whiteTitle="ABOUT"
          accentTitle="ME"
        />

        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Full-Height Glass Shatter Portrait + Vertical Outlined ABOUT ME */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex lg:col-span-5"
          >
            <PortraitFrame variant="about" />
          </motion.div>

          {/* Right Column: Introduction, Core Domains & Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-7"
          >
            <div className="glass-panel spotlight-card rounded-2xl p-6 sm:p-8">
              <div className="mb-4 flex items-start gap-2 font-mono text-[10px] tracking-[0.14em] text-[#8B5CF6] uppercase sm:items-center sm:text-xs sm:tracking-[0.18em]">
                <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF1744] sm:mt-0" />
                <span className="break-words">ENGINEER PROFILE // COIMBATORE (SITRA AIRPORT), TAMIL NADU, INDIA</span>
              </div>

              <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                Hi, I&apos;m{' '}
                <span className="font-semibold text-[#FF1744]">Tamilarasu S</span>, a{' '}
                <span className="font-medium text-white">
                  Full Stack Developer &amp; AI Developer
                </span>{' '}
                pursuing a{' '}
                <span className="font-medium text-white">
                  B.Tech in Artificial Intelligence and Data Science (2026)
                </span>
                . Across five internships, I have built modular frontend interfaces,
                integrated and evaluated REST APIs, engineered Python ETL pipelines,
                trained predictive models, and crafted interactive Power BI dashboards.
              </p>

              {/* Background Domains Grid ("WHAT I DO" inspired by Reference 2) */}
              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.22em] text-[#FF1744] uppercase">
                  CORE BACKGROUND &amp; FOCUS AREAS
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PROFILE.aboutDomains.map((domain, idx) => (
                    <div
                      key={domain}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#050505]/70 px-3.5 py-2.5 transition-colors hover:border-[#FF1744]/40"
                    >
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          idx % 2 === 0 ? 'text-[#FF1744]' : 'text-[#8B5CF6]'
                        }`}
                      />
                      <span className="text-sm font-medium text-white/90">{domain}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4 Professional Highlight Cards */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PROFILE.aboutHighlights.map((item, idx) => {
                  const Icon = HIGHLIGHT_ICONS[item.icon] || Layers;
                  const isRed = item.accent === 'red';
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="group relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#101014]/90 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF1744]/45"
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                            isRed
                              ? 'border-[#FF1744]/35 bg-[#FF1744]/10 text-[#FF1744]'
                              : 'border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[#8B5CF6]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-display text-sm font-bold leading-snug text-white">
                            {item.title}
                          </h4>
                          <p className="mt-1 font-mono text-[11px] text-[#A1A1AA]">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Reference 2 Diagonal Red Slash Accent at Bottom Right */}
              <div
                aria-hidden="true"
                className="mt-6 flex items-center justify-end gap-1.5 opacity-80"
              >
                {[0, 1, 2, 3, 4].map((bar) => (
                  <span
                    key={bar}
                    className="h-5 w-1.5 -skew-x-[24deg] rounded-sm bg-gradient-to-b from-[#FF1744] to-[#FF1744]/20"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
