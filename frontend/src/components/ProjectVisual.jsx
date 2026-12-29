import { useState } from 'react';
import { Bell, Image, Radio, Activity, Database, RefreshCw, Bot, Smartphone, Send } from 'lucide-react';

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];
const COLS = Array.from({ length: 12 }, (_, idx) => idx + 1);

function CareSeatVisual() {
  const [viewMode, setViewMode] = useState('layout');
  const [hoveredSeat, setHoveredSeat] = useState('C-06');

  const getSeatTone = (rIdx, cIdx) => {
    const score = (rIdx * 7 + cIdx * 11) % 10;
    if (viewMode === 'sync') {
      return score > 2 ? 'bg-[#8B5CF6] shadow-[0_0_6px_rgba(139,92,246,0.55)]' : 'bg-[#FF1744]/70';
    }
    if (viewMode === 'redirect') {
      if (rIdx >= 1 && rIdx <= 4 && cIdx >= 3 && cIdx <= 8) {
        return 'bg-[#FF1744] shadow-[0_0_8px_rgba(255,23,68,0.65)]';
      }
      return 'bg-white/15';
    }
    if (score >= 7) return 'bg-[#FF1744] shadow-[0_0_8px_rgba(255,23,68,0.65)]';
    if (score >= 4) return 'bg-[#8B5CF6]/80';
    return 'bg-white/15';
  };

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#07070b] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#FF1744] uppercase">
          COIMBATORE MULTIPLEX // SEATS
        </span>
        <div className="flex items-center gap-1 rounded-md border border-white/10 bg-[#101014] p-0.5">
          {[
            { id: 'layout', label: 'Layout' },
            { id: 'sync', label: 'Sync' },
            { id: 'redirect', label: 'Book' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewMode(tab.id)}
              className={`rounded px-2 py-0.5 font-mono text-[9px] uppercase transition-colors ${
                viewMode === tab.id
                  ? 'bg-[#FF1744] text-white'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="my-3 flex flex-col items-center">
        <div className="mb-3 h-1.5 w-3/4 rounded-full bg-gradient-to-r from-transparent via-[#FF1744] to-transparent shadow-[0_0_18px_rgba(255,23,68,0.7)]" />
        <div
          className="grid grid-cols-12 gap-[3px] sm:gap-1.5"
          style={{ transform: 'perspective(420px) rotateX(18deg)' }}
        >
          {ROWS.map((row, rIdx) =>
            COLS.map((col, cIdx) => {
              const id = `${row}-${String(col).padStart(2, '0')}`;
              return (
                <button
                  key={id}
                  type="button"
                  aria-label={`Seat ${id}`}
                  onMouseEnter={() => setHoveredSeat(id)}
                  onFocus={() => setHoveredSeat(id)}
                  className={`h-2 w-2 rounded-[2px] transition-transform duration-150 hover:scale-125 sm:h-3 sm:w-3 ${getSeatTone(
                    rIdx,
                    cIdx
                  )}`}
                />
              );
            })
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono text-[10px] text-[#A1A1AA]">
        <span className="inline-flex items-center gap-1.5">
          <RefreshCw className="h-3 w-3 text-[#FF1744]" />
          SEAT <span className="text-white">{hoveredSeat}</span>
        </span>
        <span className="text-[#8B5CF6]">BOOKMYSHOW REDIRECT</span>
      </div>
    </div>
  );
}

function NimmiVisual() {
  const [activeStage, setActiveStage] = useState(1);

  const stages = [
    { label: 'Photo Memories', code: 'Auto-Scroll Feed', icon: Image },
    { label: 'Reminder Alert', code: 'Web Push API', icon: Bell },
    { label: 'Cloud Keep-Alive', code: 'UptimeRobot', icon: Activity },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#07070b] p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8B5CF6] uppercase">
          <Bell className="h-3.5 w-3.5 text-[#FF1744]" />
          NIMMI&apos;S PAGE // PWA
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-2 py-0.5 font-mono text-[9px] text-white">
          <Radio className="h-2.5 w-2.5 animate-pulse text-[#FF1744]" />
          WEB PUSH
        </span>
      </div>

      <div className="my-3 space-y-2">
        {stages.map((stage, idx) => {
          const isActive = idx === activeStage;
          const StageIcon = stage.icon;
          return (
            <button
              key={stage.label}
              type="button"
              onClick={() => setActiveStage(idx)}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left transition-all ${
                isActive
                  ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/15 text-white shadow-[0_0_16px_rgba(139,92,246,0.2)]'
                  : 'border-white/[0.07] bg-[#101014]/80 text-[#A1A1AA] hover:border-white/20'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <StageIcon
                  className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-[#FF1744]' : 'text-white/40'}`}
                />
                <span className="truncate text-xs font-semibold">{stage.label}</span>
              </div>
              <span className="shrink-0 pl-2 font-mono text-[9px] text-[#A1A1AA] sm:text-[10px]">{stage.code}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono text-[10px] text-[#A1A1AA]">
        <span className="inline-flex items-center gap-1">
          <Database className="h-3 w-3 text-[#8B5CF6]" />
          SUPABASE STORAGE
        </span>
        <span className="text-white/80">STATUS: CONTINUOUS UPTIME</span>
      </div>
    </div>
  );
}

function PortfolioVisual() {
  const [activeModule, setActiveModule] = useState(0);

  const modules = [
    { label: 'Installable PWA', code: 'SW + Manifest', icon: Smartphone },
    { label: 'TAMIL AI Assistant', code: 'Render Express', icon: Bot },
    { label: 'Web3Forms Inquiry', code: 'Serverless POST', icon: Send },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#07070b] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#FF1744] uppercase">
          <Bot className="h-3.5 w-3.5" />
          TAMIL-PORTFOLIO // PWA
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#FF1744]/40 bg-[#FF1744]/10 px-2 py-0.5 font-mono text-[9px] text-white">
          <Radio className="h-2.5 w-2.5 animate-pulse text-[#FF1744]" />
          LIVE APP
        </span>
      </div>

      <div className="my-3 space-y-2">
        {modules.map((mod, idx) => {
          const isActive = idx === activeModule;
          const ModIcon = mod.icon;
          return (
            <button
              key={mod.label}
              type="button"
              onClick={() => setActiveModule(idx)}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left transition-all ${
                isActive
                  ? 'border-[#FF1744]/60 bg-[#FF1744]/15 text-white shadow-[0_0_16px_rgba(255,23,68,0.2)]'
                  : 'border-white/[0.07] bg-[#101014]/80 text-[#A1A1AA] hover:border-white/20'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <ModIcon
                  className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-[#FF1744]' : 'text-white/40'}`}
                />
                <span className="truncate text-xs font-semibold">{mod.label}</span>
              </div>
              <span className="shrink-0 pl-2 font-mono text-[9px] text-[#A1A1AA] sm:text-[10px]">
                {mod.code}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono text-[10px] text-[#A1A1AA]">
        <span>TS MONOGRAM // STANDALONE</span>
        <span className="text-[#8B5CF6]">VERCEL + RENDER</span>
      </div>
    </div>
  );
}

export default function ProjectVisual({ visualType }) {
  if (visualType === 'careseat') return <CareSeatVisual />;
  if (visualType === 'portfolio') return <PortfolioVisual />;
  return <NimmiVisual />;
}
