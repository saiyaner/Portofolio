import { useEffect, useState } from 'react';
import { TECHNOLOGIES } from '../../data/technologies';
import { motionStore, subscribeMotion } from '../../state/motionStore';

/**
 * Displays contextual information for the currently hovered or active 3D sculpture
 * without causing per-frame React re-renders.
 */
export function ObjectInformation() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return subscribeMotion(() => setTick((t) => (t + 1) % 1000000));
  }, []);

  const hovered = motionStore.hoveredTechId
    ? TECHNOLOGIES.find((t) => t.id === motionStore.hoveredTechId)
    : null;

  const active = TECHNOLOGIES[motionStore.activeTechIndex] ?? TECHNOLOGIES[0];
  const displayTech = hovered ?? active;
  const scene = motionStore.scene;

  if ((scene === 'E' || scene === 'A') && !hovered) return null;

  return (
    <aside
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-20 flex flex-col items-end gap-3 md:bottom-6 md:right-10 md:flex-row md:items-end"
    >
      {/* Contextual Sculpture Card */}
      <div
        className={`hidden max-w-[260px] rounded-xl border px-3.5 py-2.5 backdrop-blur-md transition-all duration-300 sm:block ${
          hovered
            ? 'border-white/25 bg-[#0e1016]/90 shadow-2xl'
            : 'border-white/10 bg-[#0e1016]/65'
        }`}
      >
        <div className="flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: displayTech.accentColor }}
          />
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">
            {hovered ? 'Inspecting Sculpture' : `Scene ${scene} · ${displayTech.category}`}
          </span>
        </div>

        <div className="mt-1.5 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-base font-semibold tracking-tight text-white">
            {displayTech.name}
          </h3>
          <span className="text-[10px] text-white/45">{displayTech.learningStatus}</span>
        </div>

        <p className="mt-0.5 text-[11px] leading-relaxed text-white/60">
          {displayTech.materialName} · R {displayTech.roughness.toFixed(2)} · M{' '}
          {displayTech.metallic.toFixed(2)}
        </p>

        {hovered && (
          <p className="mt-2 border-t border-white/10 pt-2 text-[11px] leading-relaxed text-white/75">
            {displayTech.description}
          </p>
        )}
      </div>

      {/* Exhibition Scene Progress Indicator */}
      <div className="hidden items-center gap-3 rounded-full border border-white/10 bg-[#0e1016]/60 px-4 py-2 backdrop-blur-md md:flex">
        {(['A', 'B', 'C', 'D', 'E'] as const).map((s) => (
          <span
            key={s}
            className={`text-[11px] font-medium tracking-widest transition-colors duration-300 ${
              scene === s ? 'text-white' : 'text-white/30'
            }`}
          >
            {s}
          </span>
        ))}
      </div>
    </aside>
  );
}
