import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, CheckCircle2, Info } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectPreviewModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#FF1744]/35 p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101014] text-[#A1A1AA] transition-colors hover:border-[#FF1744]/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-2 font-mono text-xs tracking-[0.2em] text-[#FF1744] uppercase">
              {project.code} // PROJECT OVERVIEW
            </div>
            <h3 className="font-display text-2xl font-bold text-white pr-10">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[#8B5CF6]">{project.subtitle}</p>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-4 py-3 text-xs text-white/90">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
              <span>
                This interactive preview presents an illustrative dashboard schematic for
                this project. No external live deployment URL was added for this dataset
                analysis project.
              </span>
            </div>

            <div className="mt-5 h-60">
              <ProjectVisual visualType={project.visualType} />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA]">
              {project.description}
            </p>

            <div className="mt-5">
              <h4 className="mb-2.5 font-mono text-xs tracking-[0.18em] text-white uppercase">
                KEY CAPABILITIES
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#050505]/70 px-3 py-2 text-xs text-white/90"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FF1744]" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-[#101014] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#101014] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#FF1744]/60 hover:bg-[#FF1744]/10"
              >
                <Github className="h-4 w-4" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
