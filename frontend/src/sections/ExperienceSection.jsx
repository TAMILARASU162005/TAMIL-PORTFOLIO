import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';
import SectionHeader from '../components/SectionHeader';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CAREER TRAJECTORY"
          sectionIndex="04"
          whiteTitle="INTERNSHIP"
          accentTitle="TIMELINE"
          subtitle="Five hands-on industry internships spanning modern React interfaces, REST API architecture, Python ETL pipelines, predictive modeling, and Power BI reporting."
        />

        {/* Vertical Timeline Container */}
        <div className="relative mx-auto max-w-5xl">
          {/* Glowing Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#FF1744] via-[#8B5CF6] to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              const isRed = exp.accent === 'red';

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Animated Timeline Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-3.5 top-6 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-[#050505] md:left-1/2 ${
                      isRed
                        ? 'border-[#FF1744] shadow-[0_0_16px_rgba(255,23,68,0.8)]'
                        : 'border-[#8B5CF6] shadow-[0_0_16px_rgba(139,92,246,0.8)]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isRed ? 'bg-[#FF1744]' : 'bg-[#8B5CF6]'
                      }`}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-9 w-auto md:ml-0 md:w-[calc(50%-2.25rem)] ${
                      isLeft ? 'md:pr-0' : 'md:pl-0'
                    }`}
                  >
                    <div className="glass-panel glass-panel-hover spotlight-card rounded-2xl p-4 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                            isRed
                              ? 'border-[#FF1744]/40 bg-[#FF1744]/10 text-[#FF1744]'
                              : 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#8B5CF6]'
                          }`}
                        >
                          <Calendar className="h-3 w-3" />
                          {exp.period}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
                          {exp.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold text-white sm:text-xl">
                        {exp.role}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-sm font-medium text-[#A1A1AA]">
                        <Briefcase className="h-4 w-4 text-[#FF1744]" />
                        <span className="text-white/90">{exp.company}</span>
                      </div>

                      <ul className="mt-4 space-y-2 border-t border-white/[0.08] pt-4">
                        {exp.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-sm leading-relaxed text-[#A1A1AA]"
                          >
                            <ChevronRight
                              className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                                isRed ? 'text-[#FF1744]' : 'text-[#8B5CF6]'
                              }`}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-[#050505]/75 px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
