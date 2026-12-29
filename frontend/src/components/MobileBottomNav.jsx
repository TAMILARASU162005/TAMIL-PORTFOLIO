import { useState, useEffect } from 'react';
import { Home, Code2, FolderGit2, Mail } from 'lucide-react';

const ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const TRACKED_SECTIONS = [
  'hero',
  'about',
  'skills',
  'experience',
  'projects',
  'analytics',
  'certificates',
  'contact',
];

function mapSectionToTab(sectionId) {
  if (sectionId === 'hero' || sectionId === 'about') return 'hero';
  if (sectionId === 'skills' || sectionId === 'experience') return 'skills';
  if (
    sectionId === 'projects' ||
    sectionId === 'analytics' ||
    sectionId === 'certificates'
  ) {
    return 'projects';
  }
  return 'contact';
}

export default function MobileBottomNav() {
  const [activeTab, setActiveTab] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      const offset = window.scrollY + 180;
      let current = 'hero';
      for (let i = TRACKED_SECTIONS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(TRACKED_SECTIONS[i]);
        if (el && offset >= el.offsetTop) {
          current = TRACKED_SECTIONS[i];
          break;
        }
      }
      setActiveTab(mapSectionToTab(current));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleJump = (id) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-[75] border-t border-white/10 bg-[#07070c]/92 pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_36px_rgba(0,0,0,0.8)] backdrop-blur-2xl md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 px-2">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 transition-colors active:scale-95 ${
                isActive ? 'text-white' : 'text-[#A1A1AA]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 h-[2px] w-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] shadow-[0_0_10px_#FF1744]"
                />
              )}
              <Icon
                className={`h-5 w-5 transition-colors ${
                  isActive ? 'text-[#FF1744]' : 'text-[#A1A1AA]'
                }`}
              />
              <span
                className={`font-mono text-[10px] tracking-wide ${
                  isActive ? 'font-semibold text-white' : 'text-[#A1A1AA]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
