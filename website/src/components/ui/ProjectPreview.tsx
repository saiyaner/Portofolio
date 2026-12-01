import { ProjectItem } from '../../data/technologies';

interface ProjectPreviewProps {
  project: ProjectItem;
  className?: string;
}

/**
 * 16:9 visual preview slot for project cards & case study modal.
 * Renders `project.image` when provided; otherwise displays an editorial
 * geometric SVG composition tailored to the project's accent color.
 */
export function ProjectPreview({ project, className = '' }: ProjectPreviewProps) {
  if (project.image) {
    return (
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0d12] ${className}`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0d12] ${className}`}
    >
      {/* Subtle accent glow */}
      <div
        className="absolute -right-8 -top-8 h-40 w-40 rounded-full opacity-25 blur-3xl transition-transform duration-500 group-hover:scale-125"
        style={{ backgroundColor: project.accentColor }}
      />
      <div
        className="absolute -bottom-10 left-8 h-32 w-32 rounded-full opacity-15 blur-2xl"
        style={{ backgroundColor: project.accentColor }}
      />

      {/* Editorial SVG wireframe */}
      <svg
        viewBox="0 0 400 225"
        className="relative h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${project.id}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="225" fill={`url(#grid-${project.id})`} />

        {project.id === 'material-pipeline' && (
          <g stroke={project.accentColor} fill="none" strokeWidth="1.2" opacity="0.75">
            <circle cx="200" cy="112" r="56" strokeDasharray="5 4" />
            <circle cx="200" cy="112" r="34" />
            <rect x="148" y="60" width="104" height="104" rx="14" strokeOpacity="0.45" />
          </g>
        )}

        {project.id === 'distributed-api' && (
          <g stroke={project.accentColor} fill="none" strokeWidth="1.2" opacity="0.75">
            <rect x="78" y="88" width="60" height="48" rx="8" />
            <rect x="170" y="62" width="60" height="100" rx="8" />
            <rect x="262" y="88" width="60" height="48" rx="8" />
            <line x1="138" y1="112" x2="170" y2="112" strokeDasharray="3 3" />
            <line x1="230" y1="112" x2="262" y2="112" strokeDasharray="3 3" />
          </g>
        )}

        {project.id === 'kinetic-ui' && (
          <g stroke={project.accentColor} fill="none" strokeWidth="1.2" opacity="0.75">
            <polygon points="200,45 275,112 200,180 125,112" />
            <polygon points="200,68 250,112 200,157 150,112" strokeOpacity="0.5" />
            <line x1="95" y1="112" x2="305" y2="112" strokeOpacity="0.35" />
          </g>
        )}

        {project.id === 'telemetry-engine' && (
          <g stroke={project.accentColor} fill="none" strokeWidth="1.3" opacity="0.8">
            <polyline points="55,142 110,142 135,88 165,156 195,70 228,136 260,104 290,126 345,126" />
            <line x1="55" y1="168" x2="345" y2="168" strokeOpacity="0.3" />
          </g>
        )}
      </svg>

      {/* Corner index & accent badge */}
      <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-widest text-[#a1a1aa]">
          CASE // {project.index}
        </span>
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: project.accentColor }}
        />
      </div>
    </div>
  );
}
