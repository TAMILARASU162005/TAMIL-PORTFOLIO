import { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HudScrollRail from './components/HudScrollRail';
import CommandPalette from './components/CommandPalette';
import ResumeModal from './components/ResumeModal';
import TamilAiChatbot from './components/chatbot/TamilAiChatbot';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ExperienceSection from './sections/ExperienceSection';
import ProjectsSection from './sections/ProjectsSection';
import GitHubStatsSection from './sections/GitHubStatsSection';
import AnalyticsSection from './sections/AnalyticsSection';
import CertificatesSection from './sections/CertificatesSection';
import TechnicalNotesSection from './sections/TechnicalNotesSection';
import ContactSection from './sections/ContactSection';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Delegated cursor spotlight coordinates for .spotlight-card elements
  useEffect(() => {
    const onPointerMove = (e) => {
      const card = e.target?.closest?.('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--gx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--gy', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#050505] pb-20 text-white cyber-grid-bg md:pb-0">
      <Preloader />
      <ParticleBackground />
      <HudScrollRail />
      <Navbar
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <GitHubStatsSection />
        <AnalyticsSection />
        <CertificatesSection />
        <TechnicalNotesSection />
        <ContactSection />
      </main>

      <Footer />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenChat={() => setChatOpen(true)}
      />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <TamilAiChatbot isOpen={chatOpen} onOpenChange={setChatOpen} />
      <MobileBottomNav />
    </div>
  );
}
