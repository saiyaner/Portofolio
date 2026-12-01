import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../../data/projects';
import { useLocale } from '../../state/localeStore';
import { ProjectPreview } from '../ui/ProjectPreview';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const { locale, t } = useLocale();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const d = t.projects.drawer;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <aside
        className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-[#0C0C0C] p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-xs text-[#A3A39E]">
              <span>CASE // {project.index}</span>
              <span>·</span>
              <span className="text-[#EDEDEA]">{project.year}</span>
            </div>
            <h3
              id="drawer-project-title"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#EDEDEA] md:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#A3A39E]">
              {project.subtitle[locale]}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={d.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#141414] text-[#EDEDEA] transition-colors hover:border-white/40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectPreview project={project} />
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A39E]">
              {d.problemLabel}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#EDEDEA]/90">
              {project.caseStudy.problem[locale]}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-xl border border-white/[0.08] bg-[#141414] p-5 md:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A39E]">
                {d.roleLabel}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#EDEDEA]/90 md:text-sm">
                {project.caseStudy.role[locale]}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A39E]">
                {d.architectureLabel}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#EDEDEA]/90 md:text-sm">
                {project.caseStudy.architecture[locale]}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A39E]">
              {d.impactLabel}
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.caseStudy.impact[locale].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#EDEDEA]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EDEDEA]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A39E]">
              {d.stackLabel}
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-[#141414] px-3 py-1 font-mono text-xs text-[#EDEDEA]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {(project.demoUrl || project.repoUrl) && (
          <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#EDEDEA] px-4 py-2 text-xs font-semibold text-[#0C0C0C] transition-opacity hover:opacity-90"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{d.liveDemo}</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141414] px-4 py-2 text-xs font-medium text-[#EDEDEA] transition-colors hover:border-white/40"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{d.sourceCode}</span>
              </a>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
