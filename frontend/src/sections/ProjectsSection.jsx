import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, CheckCircle2, Eye } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import SectionHeader from '../components/SectionHeader';
import ProjectVisual from '../components/ProjectVisual';
import ProjectPreviewModal from '../components/ProjectPreviewModal';

export default function ProjectsSection() {
  const [previewProject, setPreviewProject] = useState(null);

  return (
    <section id="projects" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="ENGINEERED SYSTEMS"
          sectionIndex="05"
          whiteTitle="FEATURED"
          accentTitle="PROJECTS"
          subtitle="Production-oriented applications and analytical platforms combining interactive frontend visualizations, AI diagnostics, and data engineering."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {PROJECTS.map((project, idx) => {
            const isRed = project.accent === 'red';
            return (
              <motion.article
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => setPreviewProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPreviewProject(project);
                  }
                }}
                aria-label={`Open case study for ${project.title}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel glass-panel-hover spotlight-card flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6 focus:outline-none focus:ring-2 focus:ring-[#FF1744]/60"
              >
                <div>
                  {/* Interactive Custom Visual Preview */}
                  <div
                    className="min-h-[14rem] w-full sm:h-56"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ProjectVisual visualType={project.visualType} />
                  </div>

                  {/* Title & Subtitle */}
                  <div className="mt-5 flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-[0.2em] uppercase ${
                        isRed ? 'text-[#FF1744]' : 'text-[#8B5CF6]'
                      }`}
                    >
                      {project.code}
                    </span>
                    <span className="font-mono text-[10px] text-[#A1A1AA] uppercase">
                      {project.liveDemo ? 'LIVE DEPLOYMENT' : 'DATA ANALYTICS'}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#8B5CF6]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.description}
                  </p>

                  {/* Feature Checklist */}
                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.08] pt-4">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-xs text-white/85"
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isRed ? 'text-[#FF1744]' : 'text-[#8B5CF6]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges + Action Buttons */}
                <div className="mt-6 border-t border-white/[0.08] pt-4">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#050505]/80 px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5 text-[#8B5CF6]">
                      <Eye className="h-3 w-3" />
                      <span>Click card for full case study</span>
                    </span>
                  </div>

                  <div
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.liveDemo ? (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(255,23,68,0.28)] transition-all hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(255,23,68,0.42)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(255,23,68,0.28)] transition-all hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(255,23,68,0.42)]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Interactive Preview</span>
                      </button>
                    )}

                    <a
                      href={project.githubProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Tamilarasu S on GitHub"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101014] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#FF1744]/55 hover:bg-[#FF1744]/10"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub Profile</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
}
