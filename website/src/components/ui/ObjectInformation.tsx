import { useEffect, useState } from 'react';
import { TECHNOLOGIES } from '../../data/technologies';
import { useLocale } from '../../state/localeStore';
import { motionStore, subscribeMotion } from '../../state/motionStore';

/**
 * Displays contextual 3D sculpture telemetry & A-E scene indicator.
 * Hidden during Scene A, Scene C (unless hovering, to avoid duplicating the main card),
 * Scene E, or when WebGL is inactive.
 */
export function ObjectInformation() {
  const [, setTick] = useState(0);
  const { locale, t } = useLocale();

  useEffect(() => {
    return subscribeMotion(() => setTick((n) => (n + 1) % 1000000));
  }, []);

  if (!motionStore.webglAvailable) return null;

  const hovered = motionStore.hoveredTechId
    ? TECHNOLOGIES.find((tech) => tech.id === motionStore.hoveredTechId)
    : null;

  const active = TECHNOLOGIES[motionStore.activeTechIndex] ?? TECHNOLOGIES[0];
  const displayTech = hovered ?? active;
  const scene = motionStore.scene;

  if (scene === 'E' && !hovered) return null;

  const showCard = hovered !== null || (scene !== 'A' && scene !== 'C');

  return (
    <aside
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-20 flex flex-col items-end gap-3 md:bottom-6 md:right-10 md:flex-row md:items-end"
    >
      {showCard && (
        <div
          className={`hidden max-w-[270px] rounded-xl border px-3.5 py-2.5 backdrop-blur-md transition-all duration-300 sm:block ${
            hovered
              ? 'border-white/25 bg-[#0e1016]/90 shadow-2xl'
              : 'border-white/10 bg-[#0e1016]/70'
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: displayTech.accentColor }}
            />
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#a1a1aa]">
              {hovered
                ? t.hud.inspecting
                : `${t.hud.scenePrefix} ${scene} · ${displayTech.category[locale]}`}
            </span>
          </div>

          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-base font-semibold tracking-tight text-[#f4f5f7]">
              {displayTech.name}
            </h3>
            <span className="text-[10px] text-[#a1a1aa]">
              {displayTech.learningStatus[locale]}
            </span>
          </div>

          <p className="mt-0.5 text-[11px] leading-relaxed text-[#a1a1aa]">
            {displayTech.materialName} · R {displayTech.roughness.toFixed(2)} · M{' '}
            {displayTech.metallic.toFixed(2)}
          </p>

          {hovered && (
            <p className="mt-2 border-t border-white/10 pt-2 text-[11px] leading-relaxed text-[#d4d4d8]">
              {displayTech.description[locale]}
            </p>
          )}
        </div>
      )}

      {/* Exhibition Scene Progress Indicator */}
      <div className="hidden items-center gap-3 rounded-full border border-white/10 bg-[#0e1016]/70 px-4 py-2 backdrop-blur-md md:flex">
        {(['A', 'B', 'C', 'D', 'E'] as const).map((s) => (
          <span
            key={s}
            className={`text-[11px] font-medium tracking-widest transition-colors duration-300 ${
              scene === s ? 'text-[#f4f5f7]' : 'text-[#71717a]'
            }`}
          >
            {s}
          </span>
        ))}
      </div>
    </aside>
  );
}
