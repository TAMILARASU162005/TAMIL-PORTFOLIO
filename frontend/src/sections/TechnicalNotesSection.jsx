import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowUpRight } from 'lucide-react';
import { TECHNICAL_NOTES } from '../data/technicalNotes';
import SectionHeader from '../components/SectionHeader';
import NoteModal from '../components/NoteModal';

export default function TechnicalNotesSection() {
  const [activeNote, setActiveNote] = useState(null);

  return (
    <section id="notes" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="ENGINEERING LOG"
          whiteTitle="TECHNICAL"
          accentTitle="NOTES"
          subtitle="Concise, production-tested notes documenting the backend, PWA, and AI architecture powering my deployed applications."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TECHNICAL_NOTES.map((note, idx) => {
            const isRed = note.accent === 'red';
            return (
              <motion.article
                key={note.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveNote(note)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveNote(note);
                  }
                }}
                aria-label={`Read note: ${note.title}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-panel glass-panel-hover spotlight-card group flex cursor-pointer flex-col justify-between rounded-2xl p-5 sm:p-6 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-semibold tracking-[0.18em] uppercase ${
                        isRed ? 'text-[#FF1744]' : 'text-[#8B5CF6]'
                      }`}
                    >
                      {note.code} // {note.category}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-[#A1A1AA]">
                      <Clock className="h-3 w-3" />
                      {note.readTime}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                        isRed
                          ? 'border-[#FF1744]/35 bg-[#FF1744]/10 text-[#FF1744]'
                          : 'border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[#8B5CF6]'
                      }`}
                    >
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-bold leading-snug text-white transition-colors group-hover:text-[#FF1744] sm:text-lg">
                      {note.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                    {note.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {note.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-[#050505]/80 px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-white transition-colors group-hover:text-[#8B5CF6]">
                    <span>Read Note</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <NoteModal note={activeNote} onClose={() => setActiveNote(null)} />
    </section>
  );
}
