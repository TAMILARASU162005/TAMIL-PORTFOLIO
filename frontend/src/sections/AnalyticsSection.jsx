import { motion } from 'framer-motion';
import {
  BrainCircuit,
  TrendingUp,
  BarChart3,
  Workflow,
  Sparkles,
  Network,
  Info,
} from 'lucide-react';
import { ANALYTICS_CARDS } from '../data/analytics';
import SectionHeader from '../components/SectionHeader';

const CARD_ICONS = {
  'machine-learning': BrainCircuit,
  'predictive-analytics': TrendingUp,
  'data-visualization': BarChart3,
  'etl-pipelines': Workflow,
  'ai-applications': Sparkles,
  'rest-api-integration': Network,
};

function IllustrativeVisual({ kind }) {
  if (kind === 'ml-roc') {
    return (
      <svg viewBox="0 0 260 92" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="mlGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF1744" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <line x1="20" y1="78" x2="245" y2="78" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <line x1="20" y1="10" x2="20" y2="78" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <line x1="20" y1="78" x2="245" y2="12" stroke="rgba(255,255,255,0.15)" strokeDasharray="4 4" strokeWidth="1" />
        <path
          d="M 20 78 Q 36 22, 95 16 T 245 12"
          fill="none"
          stroke="url(#mlGrad)"
          strokeWidth="2.5"
        />
        <circle cx="95" cy="16" r="3.5" fill="#FF1744" />
        <circle cx="170" cy="13" r="3.5" fill="#8B5CF6" />
      </svg>
    );
  }

  if (kind === 'forecast') {
    return (
      <svg viewBox="0 0 260 92" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="fcFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(139,92,246,0.35)" />
            <stop offset="100%" stopColor="rgba(139,92,246,0)" />
          </linearGradient>
        </defs>
        <path
          d="M 16 68 L 62 56 L 106 60 L 148 42 L 194 30 L 244 18 L 244 82 L 16 82 Z"
          fill="url(#fcFill)"
        />
        <path
          d="M 16 68 L 62 56 L 106 60 L 148 42"
          fill="none"
          stroke="#FF1744"
          strokeWidth="2.2"
        />
        <path
          d="M 148 42 L 194 30 L 244 18"
          fill="none"
          stroke="#8B5CF6"
          strokeDasharray="4 3"
          strokeWidth="2.2"
        />
        <circle cx="148" cy="42" r="3.5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (kind === 'bi-grid') {
    return (
      <div className="flex h-24 items-end gap-2 px-2 py-2" aria-hidden="true">
        {[42, 68, 54, 82, 64, 90, 72].map((val, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1 h-full justify-end">
            <div
              className={`w-full rounded-t ${
                i % 2 === 0
                  ? 'bg-gradient-to-t from-[#FF1744]/85 to-[#FF1744]/40'
                  : 'bg-gradient-to-t from-[#8B5CF6]/85 to-[#8B5CF6]/40'
              }`}
              style={{ height: `${val}%` }}
            />
          </div>
        ))}
      </div>
    );
  }

  if (kind === 'etl-flow') {
    return (
      <div className="flex h-24 items-center justify-between gap-1 sm:gap-2 px-0.5 sm:px-1" aria-hidden="true">
        {['EXTRACT', 'TRANSFORM', 'LOAD'].map((step, i) => (
          <div key={step} className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
            <div className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#050505]/90 px-1 py-2.5 text-center font-mono text-[8px] tracking-wider text-white sm:px-2 sm:py-3 sm:text-[9px]">
              <div
                className={`mx-auto mb-1.5 h-1.5 w-1.5 rounded-full ${
                  i === 1 ? 'bg-[#8B5CF6]' : 'bg-[#FF1744]'
                }`}
              />
              {step}
            </div>
            {i < 2 && <span className="shrink-0 font-mono text-[10px] text-[#FF1744] sm:text-xs">→</span>}
          </div>
        ))}
      </div>
    );
  }

  if (kind === 'ai-nodes') {
    return (
      <div className="flex h-24 items-center justify-between gap-1 sm:gap-2 px-0.5 sm:px-1" aria-hidden="true">
        {[
          { title: 'INPUT', tone: 'border-white/15' },
          { title: 'AI MODEL', tone: 'border-[#FF1744]/60 shadow-[0_0_16px_rgba(255,23,68,0.22)]' },
          { title: 'ACTION', tone: 'border-[#8B5CF6]/60' },
        ].map((node, i) => (
          <div key={node.title} className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
            <div
              className={`min-w-0 flex-1 rounded-lg border bg-[#050505]/90 px-1 py-2.5 text-center font-mono text-[8px] tracking-wider text-white sm:px-2 sm:py-3 sm:text-[9px] ${node.tone}`}
            >
              {node.title}
            </div>
            {i < 2 && <span className="shrink-0 font-mono text-[10px] text-[#8B5CF6] sm:text-xs">⚡</span>}
          </div>
        ))}
      </div>
    );
  }

  // api-lifecycle
  return (
    <div className="flex h-24 flex-col justify-center gap-2 px-1 font-mono text-[10px]" aria-hidden="true">
      <div className="flex items-center justify-between rounded-md border border-white/10 bg-[#050505]/85 px-3 py-1.5">
        <span className="text-[#FF1744]">GET / POST</span>
        <span className="text-[#A1A1AA]">Client → REST Endpoint</span>
      </div>
      <div className="flex items-center justify-between rounded-md border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3 py-1.5">
        <span className="text-[#8B5CF6]">200 OK</span>
        <span className="text-white/90">Validated JSON Payload</span>
      </div>
    </div>
  );
}

export default function AnalyticsSection() {
  return (
    <section id="analytics" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="INTELLIGENCE COMMAND"
          sectionIndex="06"
          whiteTitle="AI &amp; DATA"
          accentTitle="ANALYTICS"
          subtitle="Architectural overview of applied machine learning, predictive modeling, ETL data engineering, BI visualization, and REST API workflows."
        />

        {/* Clear Illustrative Notice Banner */}
        <div className="glass-panel mb-8 flex flex-col gap-3 rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3 sm:items-center">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#8B5CF6] sm:mt-0" />
            <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
              <span className="font-semibold text-white">Illustrative Dashboard Notice:</span>{' '}
              The schematic charts below are illustrative sample visualizations representing
              workflow architecture and engineering capabilities—not live production telemetry.
            </p>
          </div>
          <span className="shrink-0 self-start rounded-md border border-[#FF1744]/40 bg-[#FF1744]/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#FF1744] uppercase sm:self-auto">
            ILLUSTRATIVE SAMPLES
          </span>
        </div>

        {/* 6 Dashboard Capability Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ANALYTICS_CARDS.map((card, idx) => {
            const Icon = CARD_ICONS[card.id] || BrainCircuit;
            const isRed = card.accent === 'red';

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-panel glass-panel-hover spotlight-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isRed
                            ? 'border-[#FF1744]/40 bg-[#FF1744]/10 text-[#FF1744]'
                            : 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#8B5CF6]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                          {card.code}
                        </span>
                        <h3 className="font-display text-lg font-bold text-white">
                          {card.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-2 font-mono text-[11px] text-[#8B5CF6]">
                    {card.subtitle}
                  </p>

                  {/* Illustrative Visual Box */}
                  <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#060609] p-3">
                    <IllustrativeVisual kind={card.visualKind} />
                    <div className="mt-2 border-t border-white/[0.06] pt-2 text-center font-mono text-[9px] tracking-[0.12em] text-[#A1A1AA] uppercase">
                      {card.illustrativeCaption}
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                    {card.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-[#050505]/75 px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
