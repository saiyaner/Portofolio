import { useEffect, useState } from 'react';
import { TECHNOLOGIES } from '../../data/technologies';
import { motionStore, subscribeMotion } from '../../state/motionStore';

/**
 * Subtle radial ambient wash behind the 3D exhibition canvas that shifts
 * color smoothly to match the active technology sculpture.
 */
export function AmbientBackdrop() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return subscribeMotion(() => setTick((t) => (t + 1) % 1000000));
  }, []);

  const activeTech = TECHNOLOGIES[motionStore.activeTechIndex] ?? TECHNOLOGIES[0];
  const hoveredTech = motionStore.hoveredTechId
    ? TECHNOLOGIES.find((t) => t.id === motionStore.hoveredTechId)
    : null;
  const accent = (hoveredTech ?? activeTech).accentColor;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-all duration-700"
      aria-hidden="true"
    >
      {/* Primary soft radial wash */}
      <div
        className="absolute left-1/2 top-1/2 h-[78vh] w-[78vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.14] blur-[140px] transition-colors duration-700"
        style={{ backgroundColor: accent }}
      />
      {/* Subtle architectural vertical frame lines */}
      <div className="mx-auto flex h-full max-w-7xl justify-between px-6 md:px-12">
        <div className="h-full w-px bg-white/[0.04]" />
        <div className="hidden h-full w-px bg-white/[0.03] md:block" />
        <div className="h-full w-px bg-white/[0.04]" />
      </div>
    </div>
  );
}
