import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
  Lightbulb,
  Wrench,
  Layers,
} from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectPreviewModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const caseStudy = project?.caseStudy;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-5"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto overflow-x-hidden rounded-2xl border border-[#FF1744]/35 bg-[#07070c]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(255,23,68,0.12)] sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="sticky float-right top-0 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#101014]/95 text-[#A1A1AA] transition-colors hover:border-[#FF1744]/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="mb-2 font-mono text-[11px] tracking-[0.2em] text-[#FF1744] uppercase">
              {project.code} // CASE STUDY
            </div>
            <h3
              id="project-modal-title"
              className="pr-12 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#8B5CF6]">
              {project.subtitle}
            </p>

            {/* Action Buttons & Tech Stack */}
            <div className="mt-5 flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-[#101014] px-2.5 py-1 font-mono text-[11px] text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex shrink-0 flex-wrap gap-2.5">
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,23,68,0.3)] transition-transform hover:scale-[1.02]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
                <a
                  href={project.githubProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101014] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FF1744]/60 hover:bg-[#FF1744]/10"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Interactive Visual */}
            <div className="mt-5 min-h-[14rem] sm:h-56">
              <ProjectVisual visualType={project.visualType} />
            </div>

            {/* Problem & Solution */}
            {caseStudy && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#FF1744]/25 bg-[#FF1744]/[0.05] p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#FF1744] uppercase">
                    <Lightbulb className="h-3.5 w-3.5" />
                    <span>Problem Statement</span>
                  </div>
                  <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
                    {caseStudy.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/[0.06] p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#A78BFA] uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                    <span>Solution Overview</span>
                  </div>
                  <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
                    {caseStudy.solution}
                  </p>
                </div>
              </div>
            )}

            {/* Visual Architecture Flow */}
            {caseStudy?.architecture?.length > 0 && (
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-white uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#FF1744]" />
                  <span>Architecture Flow</span>
                </div>
                <div className="flex flex-col items-stretch gap-2 rounded-xl border border-white/10 bg-[#050508]/90 p-4 sm:flex-row sm:items-center sm:justify-between">
                  {caseStudy.architecture.map((node, idx) => (
                    <div
                      key={node.label}
                      className="flex flex-1 flex-col items-center gap-2 sm:flex-row"
                    >
                      <div
                        className={`w-full flex-1 rounded-xl border px-3 py-3 text-center ${
                          idx % 2 === 0
                            ? 'border-[#FF1744]/40 bg-[#FF1744]/[0.08] shadow-[0_0_16px_rgba(255,23,68,0.14)]'
                            : 'border-[#8B5CF6]/45 bg-[#8B5CF6]/[0.1] shadow-[0_0_16px_rgba(139,92,246,0.16)]'
                        }`}
                      >
                        <div className="font-display text-xs font-bold text-white">
                          {node.label}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] text-[#A1A1AA]">
                          {node.sub}
                        </div>
                      </div>
                      {idx < caseStudy.architecture.length - 1 && (
                        <>
                          <ArrowDown className="h-4 w-4 shrink-0 text-[#FF1744] sm:hidden" />
                          <ArrowRight className="hidden h-4 w-4 shrink-0 text-[#FF1744] sm:block" />
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Technical Challenges & Solutions */}
            {caseStudy?.challenges?.length > 0 && (
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-white uppercase">
                  <Wrench className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  <span>Key Technical Challenges &amp; Solutions</span>
                </div>
                <div className="space-y-3">
                  {caseStudy.challenges.map((item, idx) => (
                    <div
                      key={item.challenge}
                      className="rounded-xl border border-white/[0.08] bg-[#101014]/85 p-4"
                    >
                      <div className="flex items-start gap-2.5 text-xs font-semibold text-white sm:text-sm">
                        <span className="mt-0.5 font-mono text-[11px] text-[#FF1744]">
                          0{idx + 1}.
                        </span>
                        <span>{item.challenge}</span>
                      </div>
                      <p className="mt-1.5 pl-6 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                        <span className="font-mono text-[10px] tracking-wider text-[#8B5CF6] uppercase">
                          Solved:{' '}
                        </span>
                        {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Highlights */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <h4 className="mb-2.5 font-mono text-xs tracking-[0.18em] text-white uppercase">
                KEY HIGHLIGHTS
              </h4>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2 rounded-lg border border-white/[0.07] bg-[#050505]/70 px-3 py-2 text-xs text-white/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF1744]" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
