import { useState } from 'react';
import { Activity, Cpu, Layers, Radio, Zap } from 'lucide-react';

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const COLS = Array.from({ length: 12 }, (_, idx) => idx + 1);

function ScreenSenseVisual() {
  const [portalMode, setPortalMode] = useState('heatmap');
  const [hoveredSeat, setHoveredSeat] = useState('D-06');

  const getSeatTone = (rIdx, cIdx) => {
    const score = (rIdx * 7 + cIdx * 11) % 10;
    if (portalMode === 'elasticity') {
      if (rIdx >= 2 && rIdx <= 5 && cIdx >= 3 && cIdx <= 8) {
        return 'bg-[#FF1744] shadow-[0_0_8px_rgba(255,23,68,0.6)]';
      }
      if (rIdx >= 1 && rIdx <= 6) {
        return 'bg-[#8B5CF6]/75';
      }
      return 'bg-white/20';
    }
    if (portalMode === 'forecast') {
      return score > 2 ? 'bg-[#8B5CF6] shadow-[0_0_6px_rgba(139,92,246,0.55)]' : 'bg-[#FF1744]/65';
    }
    if (score >= 7) return 'bg-[#FF1744] shadow-[0_0_8px_rgba(255,23,68,0.65)]';
    if (score >= 4) return 'bg-[#8B5CF6]/80';
    return 'bg-white/15';
  };

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#07070b] p-4">
      {/* Top 3-Portal Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#FF1744] uppercase">
          3D AUDITORIUM // 96 SEATS
        </span>
        <div className="flex items-center gap-1 rounded-md border border-white/10 bg-[#101014] p-0.5">
          {[
            { id: 'heatmap', label: 'Occupancy' },
            { id: 'elasticity', label: 'Elasticity' },
            { id: 'forecast', label: 'Forecast' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPortalMode(tab.id)}
              className={`rounded px-2 py-0.5 font-mono text-[9px] uppercase transition-colors ${
                portalMode === tab.id
                  ? 'bg-[#FF1744] text-white'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Curved Screen Arc + 96-Seat Perspective Matrix */}
      <div className="my-3 flex flex-col items-center">
        <div className="mb-3 h-1.5 w-3/4 rounded-full bg-gradient-to-r from-transparent via-[#FF1744] to-transparent shadow-[0_0_18px_rgba(255,23,68,0.7)]" />
        <div
          className="grid grid-cols-12 gap-1 sm:gap-1.5"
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
                  className={`h-2.5 w-2.5 rounded-[2px] transition-transform duration-150 hover:scale-125 sm:h-3 sm:w-3 ${getSeatTone(
                    rIdx,
                    cIdx
                  )}`}
                />
              );
            })
          )}
        </div>
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono text-[10px] text-[#A1A1AA]">
        <span>
          SEAT <span className="text-white">{hoveredSeat}</span>
        </span>
        <span className="text-[#8B5CF6]">3 PORTALS ACTIVE</span>
      </div>
    </div>
  );
}

function ServiceSnapVisual() {
  const [activeStage, setActiveStage] = useState(1);

  const stages = [
    { label: 'Ticket Submitted', code: 'POST /api/tickets' },
    { label: 'AI Diagnostics', code: 'NLP + Triage Engine' },
    { label: 'Live Status Sync', code: 'Async REST Stream' },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#07070b] p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8B5CF6] uppercase">
          <Cpu className="h-3.5 w-3.5 text-[#FF1744]" />
          SERVICESNAP AI PIPELINE
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-2 py-0.5 font-mono text-[9px] text-white">
          <Radio className="h-2.5 w-2.5 animate-pulse text-[#FF1744]" />
          ASYNC REST
        </span>
      </div>

      <div className="my-3 space-y-2">
        {stages.map((stage, idx) => {
          const isActive = idx === activeStage;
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
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive ? 'bg-[#FF1744] shadow-[0_0_8px_#FF1744]' : 'bg-white/25'
                  }`}
                />
                <span className="text-xs font-semibold">{stage.label}</span>
              </div>
              <span className="font-mono text-[10px] text-[#A1A1AA]">{stage.code}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono text-[10px] text-[#A1A1AA]">
        <span className="inline-flex items-center gap-1">
          <Zap className="h-3 w-3 text-[#FF1744]" />
          SECURE SUBMISSION
        </span>
        <span className="text-white/80">STATUS: LIVE UPDATES</span>
      </div>
    </div>
  );
}

function EvAnalyticsVisual() {
  const bars = [
    { label: 'BEV', height: '78%', color: 'from-[#FF1744] to-[#FF4569]' },
    { label: 'PHEV', height: '52%', color: 'from-[#8B5CF6] to-[#A78BFA]' },
    { label: 'REG-A', height: '66%', color: 'from-[#FF1744] to-[#8B5CF6]' },
    { label: 'REG-B', height: '44%', color: 'from-[#8B5CF6] to-[#FF1744]' },
    { label: 'YOY', height: '86%', color: 'from-[#FF1744] to-[#FF4569]' },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#07070b] p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#FF1744] uppercase">
          <Activity className="h-3.5 w-3.5" />
          POWER BI // EV ANALYTICS
        </span>
        <span className="rounded border border-white/10 bg-[#101014] px-2 py-0.5 font-mono text-[9px] text-[#A1A1AA]">
          ILLUSTRATIVE LAYOUT
        </span>
      </div>

      {/* Illustrative Multi-Bar Chart */}
      <div className="my-3 flex h-28 items-end justify-between gap-2.5 rounded-lg border border-white/[0.06] bg-[#101014]/70 px-4 py-3">
        {bars.map((bar) => (
          <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <div className="flex w-full flex-1 items-end">
              <div
                className={`w-full rounded-t-md bg-gradient-to-t ${bar.color} opacity-90 transition-all duration-300`}
                style={{ height: bar.height }}
              />
            </div>
            <span className="font-mono text-[9px] text-[#A1A1AA]">{bar.label}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono text-[10px] text-[#A1A1AA]">
        <span className="inline-flex items-center gap-1">
          <Layers className="h-3 w-3 text-[#8B5CF6]" />
          PANDAS ETL CLEANED
        </span>
        <span className="text-white/80">REGIONAL &amp; CATEGORY</span>
      </div>
    </div>
  );
}

export default function ProjectVisual({ visualType }) {
  if (visualType === 'screensense') return <ScreenSenseVisual />;
  if (visualType === 'servicesnap') return <ServiceSnapVisual />;
  return <EvAnalyticsVisual />;
}
