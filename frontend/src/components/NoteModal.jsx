import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, BookOpen, Code2 } from 'lucide-react';

export default function NoteModal({ note, onClose }) {
  useEffect(() => {
    if (!note) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [note, onClose]);

  return (
    <AnimatePresence>
      {note && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-5"
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="note-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto overflow-x-hidden rounded-2xl border border-[#8B5CF6]/40 bg-[#07070c]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(139,92,246,0.14)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close technical note"
              className="sticky float-right top-0 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#101014]/95 text-[#A1A1AA] transition-colors hover:border-[#FF1744]/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-2 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase">
              <span className="text-[#FF1744]">{note.code} // {note.category}</span>
              <span className="inline-flex items-center gap-1 text-[#A1A1AA]">
                <Clock className="h-3 w-3 text-[#8B5CF6]" />
                {note.readTime}
              </span>
            </div>

            <h3
              id="note-modal-title"
              className="pr-12 font-display text-xl font-bold leading-snug text-white sm:text-2xl"
            >
              {note.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              {note.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5 border-b border-white/10 pb-5">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-[#101014] px-2.5 py-1 font-mono text-[10px] text-white/85"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 space-y-5">
              {note.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="flex items-center gap-2 font-display text-sm font-bold text-white sm:text-base">
                    <BookOpen className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
                    <span>{section.heading}</span>
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            {note.codeSnippet && (
              <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#050508]">
                <div className="flex items-center gap-2 border-b border-white/10 bg-[#101014]/90 px-4 py-2.5 font-mono text-[11px] text-[#A1A1AA]">
                  <Code2 className="h-3.5 w-3.5 text-[#FF1744]" />
                  <span>{note.codeTitle || 'Key Code Takeaway'}</span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-white/90 sm:text-xs">
                  <code>{note.codeSnippet}</code>
                </pre>
              </div>
            )}
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
