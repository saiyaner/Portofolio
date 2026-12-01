import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../../data/technologies';
import { useLocale } from '../../state/localeStore';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Accessible interactive Case Study modal supporting Esc key and backdrop click.
 */
export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const { locale, t } = useLocale();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const modalText = t.projects.modal;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0f1219] p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: project.accentColor }}
              />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#a1a1aa]">
                {project.index} · {project.year}
              </span>
            </div>
            <h3
              id="case-study-title"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#f4f5f7] md:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#a1a1aa]">
              {project.subtitle[locale]}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={modalText.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#121620] text-[#d4d4d8] transition-colors hover:border-white/35 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 16:9 Visual Preview */}
        <div className="mt-6">
          <ProjectPreview project={project} />
        </div>

        {/* Case Study Sections */}
        <div className="mt-6 space-y-6">
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a1a1aa]">
              {modalText.problemLabel}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#d4d4d8]">
              {project.caseStudy.problem[locale]}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 rounded-xl border border-white/10 bg-[#121620] p-5 md:grid-cols-2">
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a1a1aa]">
                {modalText.roleLabel}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#d4d4d8] md:text-sm">
                {project.caseStudy.role[locale]}
              </p>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a1a1aa]">
                {modalText.architectureLabel}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#d4d4d8] md:text-sm">
                {project.caseStudy.architecture[locale]}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a1a1aa]">
              {modalText.impactLabel}
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.caseStudy.impact[locale].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#f4f5f7]/90"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a1a1aa]">
              {modalText.stackLabel}
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-[#121620] px-3 py-1 text-xs text-[#d4d4d8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Optional Live Demo / Source Code Links */}
        {(project.demoUrl || project.repoUrl) && (
          <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f5f7] px-4 py-2 text-xs font-semibold text-[#0b0d12] transition-opacity hover:opacity-90"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{modalText.liveDemo}</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#121620] px-4 py-2 text-xs font-medium text-[#f4f5f7] transition-colors hover:border-white/40"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{modalText.sourceCode}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
