import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem, SELECTED_PROJECTS } from '../../data/projects';
import { useLocale } from '../../state/localeStore';
import { ProjectPreview } from '../ui/ProjectPreview';
import { CaseStudyDrawer } from './CaseStudyDrawer';

export function SelectedWorksSection() {
  const { locale, t } = useLocale();
  const [hoveredProject, setHoveredProject] = useState<ProjectItem>(SELECTED_PROJECTS[0]);
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="border-t border-white/[0.08] bg-[#0C0C0C]/88 px-5 py-20 backdrop-blur-[2px] md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3A39E]">
              {t.projects.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#EDEDEA] md:text-4xl">
              {t.projects.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A3A39E]">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            {SELECTED_PROJECTS.map((project) => {
              const isFocused = hoveredProject.id === project.id;
              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setHoveredProject(project)}
                  onFocus={() => setHoveredProject(project)}
                  onClick={() => setDrawerProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setDrawerProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${project.title} — ${t.projects.viewCaseStudy}`}
                  className={`group cursor-pointer rounded-2xl border p-5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EDEDEA] ${
                    isFocused
                      ? 'border-white/30 bg-[#141414]'
                      : 'border-white/[0.08] bg-[#141414]/55 hover:border-white/20'
                  }`}
                >
                  <div className="mb-4 lg:hidden">
                    <ProjectPreview project={project} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#A3A39E]">
                      {project.index} · {project.year}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A3A39E] transition-colors group-hover:text-[#EDEDEA]">
                      <span>{t.projects.viewCaseStudy}</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0C0C0C] text-[#EDEDEA] transition-colors group-hover:border-[#EDEDEA] group-hover:bg-[#EDEDEA] group-hover:text-[#0C0C0C]">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#EDEDEA] md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A39E]">
                    {project.subtitle[locale]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A39E]">
                    {project.summary[locale]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-[#0C0C0C] px-2.5 py-0.5 font-mono text-[11px] text-[#EDEDEA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-24 rounded-2xl border border-white/[0.08] bg-[#141414] p-6">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A39E]">
                  {t.projects.stageLabel} // {hoveredProject.index}
                </span>
                <span className="font-mono text-xs text-[#EDEDEA]">
                  {hoveredProject.year}
                </span>
              </div>

              <div className="mt-5">
                <ProjectPreview project={hoveredProject} />
              </div>

              <div className="mt-5">
                <h3 className="font-display text-2xl font-bold text-[#EDEDEA]">
                  {hoveredProject.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#A3A39E]">
                  {hoveredProject.subtitle[locale]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A3A39E]">
                  {hoveredProject.summary[locale]}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {hoveredProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#0C0C0C] px-2.5 py-1 font-mono text-[11px] text-[#EDEDEA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerProject(hoveredProject)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#EDEDEA] px-4 py-2 text-xs font-semibold text-[#0C0C0C] transition-opacity hover:opacity-90"
                  >
                    <span>{t.projects.viewCaseStudy}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CaseStudyDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
