import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Terminal,
  ArrowRight,
  Download,
  FileText,
  Copy,
  Check,
  Linkedin,
  Github,
  Bot,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function CommandPalette({ isOpen, onClose, onOpenResume, onOpenChat }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedLabel, setCopiedLabel] = useState('');
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      { id: 'nav-hero', group: 'Navigate', label: 'Jump to Hero', hint: '01', run: () => scrollSection('hero') },
      { id: 'nav-about', group: 'Navigate', label: 'Jump to About Me', hint: '02', run: () => scrollSection('about') },
      { id: 'nav-skills', group: 'Navigate', label: 'Jump to Technical Skills', hint: '03', run: () => scrollSection('skills') },
      { id: 'nav-exp', group: 'Navigate', label: 'Jump to Internship Timeline', hint: '04', run: () => scrollSection('experience') },
      { id: 'nav-projects', group: 'Navigate', label: 'Jump to Featured Projects', hint: '05', run: () => scrollSection('projects') },
      { id: 'nav-analytics', group: 'Navigate', label: 'Jump to AI & Data Analytics', hint: '06', run: () => scrollSection('analytics') },
      { id: 'nav-certs', group: 'Navigate', label: 'Jump to Certificates', hint: '07', run: () => scrollSection('certificates') },
      { id: 'nav-contact', group: 'Navigate', label: 'Jump to Contact', hint: '08', run: () => scrollSection('contact') },
      {
        id: 'act-open-chat',
        group: 'Actions',
        label: 'Ask TAMIL AI Assistant',
        hint: 'AI',
        icon: Bot,
        run: () => {
          onClose();
          onOpenChat?.();
        },
      },
      {
        id: 'act-preview-resume',
        group: 'Actions',
        label: 'Preview Resume Inline',
        hint: 'MODAL',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-download-resume',
        group: 'Actions',
        label: 'Download Resume PDF',
        hint: 'PDF',
        icon: Download,
        run: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumePath;
          a.download = PROFILE.resumeFileName;
          a.click();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.contact.email})`,
        hint: 'COPY',
        icon: Copy,
        run: () => copyText('Email', PROFILE.contact.email),
      },
      {
        id: 'act-copy-phone',
        group: 'Actions',
        label: `Copy Phone (${PROFILE.contact.phone})`,
        hint: 'COPY',
        icon: Copy,
        run: () => copyText('Phone', PROFILE.contact.phone),
      },
      {
        id: 'act-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        hint: 'EXT',
        icon: Github,
        run: () => {
          window.open(PROFILE.contact.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        hint: 'EXT',
        icon: Linkedin,
        run: () => {
          window.open(PROFILE.contact.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [onClose, onOpenResume, onOpenChat]
  );

  function scrollSection(id) {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  async function copyText(label, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      setTimeout(() => {
        setCopiedLabel('');
        onClose();
      }, 650);
    } catch {
      onClose();
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/75 px-4 pt-12 backdrop-blur-md sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-xl overflow-hidden rounded-2xl border border-[#FF1744]/40 shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
          >
            {/* Command Input Header */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Terminal className="h-4 w-4 shrink-0 text-[#FF1744]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or search sections (e.g. projects, resume, email)..."
                aria-label="Command palette search"
                className="w-full bg-transparent text-base text-white placeholder-[#A1A1AA]/60 outline-none sm:text-sm"
              />
              {copiedLabel && (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                  <Check className="h-3 w-3" />
                  {copiedLabel} Copied
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md border border-white/10 p-1 text-[#A1A1AA] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Command List */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="flex items-center justify-center gap-2 py-8 font-mono text-xs text-[#A1A1AA]">
                  <Search className="h-4 w-4" />
                  <span>No matching command found.</span>
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon || ArrowRight;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border border-[#FF1744]/40 bg-gradient-to-r from-[#FF1744]/15 to-[#8B5CF6]/15 text-white'
                          : 'border border-transparent text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`h-4 w-4 ${
                            active ? 'text-[#FF1744]' : 'text-[#8B5CF6]'
                          }`}
                        />
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#A1A1AA]/75 uppercase">
                          {item.group}
                        </span>
                        <span className="rounded border border-white/10 bg-[#050505] px-1.5 py-0.5 font-mono text-[10px] text-[#FF1744]">
                          {item.hint}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-[#050505]/80 px-4 py-2 font-mono text-[10px] text-[#A1A1AA]">
              <span>↑↓ Navigate • Enter Run</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
