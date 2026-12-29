import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, Briefcase, GraduationCap, Code2, Award } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EXPERIENCES } from '../data/experience';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { CERTIFICATES } from '../data/certificates';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[65] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#FF1744]/40"
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#08080c] px-5 py-4">
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#FF1744] uppercase">
                  RESUME PREVIEW // {PROFILE.resumeFileName}
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {PROFILE.name} — {PROFILE.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#101014] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#8B5CF6]"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,23,68,0.3)] transition-transform hover:scale-[1.02]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101014] text-[#A1A1AA] hover:border-[#FF1744]/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Structured Inline Resume Body */}
            <div className="overflow-y-auto p-6 space-y-6 bg-[#07070b]">
              <div className="rounded-xl border border-white/10 bg-[#101014]/80 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-display text-2xl font-bold text-white">
                      {PROFILE.displayName}
                    </h4>
                    <p className="text-sm font-medium text-[#FF1744]">{PROFILE.title}</p>
                  </div>
                  <div className="font-mono text-xs text-[#A1A1AA]">
                    {PROFILE.location} • {PROFILE.contact.email} • {PROFILE.contact.phone}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {PROFILE.summary}
                </p>
              </div>

              {/* Education */}
              <div className="rounded-xl border border-white/10 bg-[#101014]/70 p-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs tracking-wider text-[#FF1744] uppercase">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </div>
                <div className="flex items-center justify-between text-sm font-semibold text-white">
                  <span>{PROFILE.degree}</span>
                </div>
              </div>

              {/* Experience */}
              <div className="rounded-xl border border-white/10 bg-[#101014]/70 p-5">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-[#8B5CF6] uppercase">
                  <Briefcase className="h-4 w-4" />
                  <span>Internship Experience (5)</span>
                </div>
                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="border-l-2 border-[#FF1744]/50 pl-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">
                          {exp.role} — {exp.company}
                        </span>
                        <span className="font-mono text-xs text-[#A1A1AA]">{exp.period}</span>
                      </div>
                      <ul className="mt-1 list-disc pl-4 text-xs text-[#A1A1AA] space-y-0.5">
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects + Skills + Certifications */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#101014]/70 p-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-[#FF1744] uppercase">
                    <Code2 className="h-4 w-4" />
                    <span>Featured Projects</span>
                  </div>
                  <div className="space-y-3">
                    {PROJECTS.map((p) => (
                      <div key={p.id}>
                        <div className="text-sm font-bold text-white">{p.title}</div>
                        <div className="font-mono text-[11px] text-[#8B5CF6]">
                          {p.technologies.join(' • ')}
                        </div>
                        <p className="mt-1 text-xs text-[#A1A1AA]">{p.subtitle}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#101014]/70 p-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-[#8B5CF6] uppercase">
                    <Award className="h-4 w-4" />
                    <span>Skills &amp; Certifications ({CERTIFICATES.length})</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-[#A1A1AA]">
                    {SKILL_CATEGORIES.map((cat) => (
                      <div key={cat.id}>
                        <span className="font-semibold text-white">{cat.label}:</span>{' '}
                        {cat.skills.map((s) => s.name).join(', ')}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
