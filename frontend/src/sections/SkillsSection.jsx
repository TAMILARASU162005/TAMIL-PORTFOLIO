import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  CloudCog,
  BarChart3,
  Wrench,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import SectionHeader from '../components/SectionHeader';

const CATEGORY_ICONS = {
  Code2,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  CloudCog,
  BarChart3,
  Wrench,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSkill, setActiveSkill] = useState(null);

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="SYSTEM CAPABILITIES"
          sectionIndex="03"
          whiteTitle="TECHNICAL"
          accentTitle="SKILLS"
          subtitle="Interactive engineering & data science stack spanning full-stack web development, REST APIs, Python ETL workflows, machine learning, cloud tools, and BI visualization."
        />

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[40px] rounded-lg border px-3.5 py-2.5 font-mono text-xs tracking-wider uppercase transition-all sm:py-2 ${
              selectedCategory === 'all'
                ? 'border-[#FF1744] bg-gradient-to-r from-[#FF1744]/20 to-[#8B5CF6]/20 text-white shadow-[0_0_20px_rgba(255,23,68,0.2)]'
                : 'border-white/10 bg-[#101014]/80 text-[#A1A1AA] hover:border-white/25 hover:text-white'
            }`}
          >
            All Modules ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[40px] rounded-lg border px-3.5 py-2.5 font-mono text-xs tracking-wider uppercase transition-all sm:py-2 ${
                  isSelected
                    ? 'border-[#FF1744] bg-[#FF1744]/15 text-white shadow-[0_0_18px_rgba(255,23,68,0.22)]'
                    : 'border-white/10 bg-[#101014]/80 text-[#A1A1AA] hover:border-white/25 hover:text-white'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Skill Telemetry Inspector Bar */}
        <div className="glass-panel mb-8 flex flex-col justify-between gap-3 rounded-xl border border-white/10 px-5 py-3.5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 font-mono text-xs text-[#A1A1AA]">
            <Sparkles className="h-4 w-4 shrink-0 text-[#FF1744]" />
            {activeSkill ? (
              <span>
                <span className="font-semibold text-white">{activeSkill.name}</span>
                <span className="mx-2 text-white/30">//</span>
                <span className="text-[#8B5CF6]">{activeSkill.category}</span>
                <span className="mx-2 text-white/30">—</span>
                <span>{activeSkill.context}</span>
              </span>
            ) : (
              <span>
                Select or hover any skill module to inspect its applied engineering context.
              </span>
            )}
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA]/75 uppercase">
            TELEMETRY // INTERACTIVE STACK
          </span>
        </div>

        {/* Interactive Skills Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon] || Code2;
            const isRed = category.accent === 'red';

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="glass-panel glass-panel-hover spotlight-card group relative overflow-hidden rounded-2xl p-5 sm:p-6"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                        isRed
                          ? 'border-[#FF1744]/40 bg-[#FF1744]/10 text-[#FF1744]'
                          : 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#8B5CF6]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                        {category.code}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">
                        {category.label}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-md border border-white/10 bg-[#050505]/80 px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
                    {category.skills.length} items
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                  {category.description}
                </p>

                {/* Subtle Animated Scan Progress Indicator (No fake proficiency percentages) */}
                <div className="relative mt-4 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className={`animate-scan-bar h-full w-2/5 rounded-full ${
                      isRed
                        ? 'bg-gradient-to-r from-transparent via-[#FF1744] to-transparent'
                        : 'bg-gradient-to-r from-transparent via-[#8B5CF6] to-transparent'
                    }`}
                  />
                </div>

                {/* Interactive Skill Chips */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => {
                    const isFocused =
                      activeSkill?.name === skill.name &&
                      activeSkill?.category === category.label;
                    return (
                      <button
                        key={`${category.id}-${skill.name}`}
                        type="button"
                        onMouseEnter={() =>
                          setActiveSkill({
                            name: skill.name,
                            context: skill.context,
                            category: category.label,
                          })
                        }
                        onClick={() =>
                          setActiveSkill({
                            name: skill.name,
                            context: skill.context,
                            category: category.label,
                          })
                        }
                        className={`group/chip relative overflow-hidden rounded-lg border px-3 py-2 text-left transition-all duration-200 ${
                          isFocused
                            ? 'border-[#FF1744]/70 bg-[#FF1744]/15 text-white shadow-[0_0_16px_rgba(255,23,68,0.2)]'
                            : 'border-white/10 bg-[#050505]/75 text-white/90 hover:border-[#8B5CF6]/50 hover:bg-[#15151C]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isRed ? 'bg-[#FF1744]' : 'bg-[#8B5CF6]'
                            }`}
                          />
                          <span className="text-xs font-semibold sm:text-sm">
                            {skill.name}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5">
                          <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#FF1744]/70 to-[#8B5CF6]/70 transition-all duration-300 group-hover/chip:w-14" />
                          <span className="font-mono text-[10px] text-[#A1A1AA]">
                            {skill.context}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
