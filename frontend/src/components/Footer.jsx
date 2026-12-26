import { Linkedin, Github, Mail, Phone, ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { label: 'LinkedIn', href: PROFILE.contact.linkedin, icon: Linkedin, external: true },
    { label: 'GitHub', href: PROFILE.contact.github, icon: Github, external: true },
    { label: 'Email', href: `mailto:${PROFILE.contact.email}`, icon: Mail, external: false },
    { label: 'Phone', href: PROFILE.contact.phoneHref, icon: Phone, external: false },
  ];

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#050505]/95 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <div className="font-display text-lg font-bold tracking-[0.16em] text-white uppercase">
            {PROFILE.displayName}
          </div>
          <div className="mt-1 font-mono text-xs text-[#A1A1AA]">
            {PROFILE.title}
          </div>
          <div className="mt-2 font-mono text-[11px] text-[#A1A1AA]/75">
            Copyright &copy; 2026 Tamilarasu S.
          </div>
        </div>

        <div className="flex items-center gap-3">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#101014] text-[#A1A1AA] transition-all hover:-translate-y-0.5 hover:border-[#FF1744]/55 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="ml-2 flex h-10 w-10 items-center justify-center rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-white transition-all hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/20"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
