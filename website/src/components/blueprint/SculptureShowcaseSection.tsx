import { useEffect, useState } from 'react';
import { TECHNOLOGIES } from '../../data/technologies';
import { useLocale } from '../../state/localeStore';
import { motionStore, subscribeMotion } from '../../state/motionStore';

/**
 * Dedicated full-height showcase section where the 8 3D sculptures rotate
 * along a compact semicircle in the background alongside each description.
 */
export function SculptureShowcaseSection() {
  const { locale, t } = useLocale();
  const [, setTick] = useState(0);

  useEffect(() => {
    return subscribeMotion(() => setTick((n) => (n + 1) % 1000000));
  }, []);

  const hovered = motionStore.hoveredTechId
    ? TECHNOLOGIES.find((item) => item.id === motionStore.hoveredTechId)
    : null;
  const activeIndex = motionStore.activeTechIndex;
  const activeTech = hovered ?? TECHNOLOGIES[activeIndex] ?? TECHNOLOGIES[0];
  const displayIdx = TECHNOLOGIES.findIndex((item) => item.id === activeTech.id);

  const scrollToTech = (idx: number) => {
    const el = document.getElementById('sculptures');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const ratio = (idx / (TECHNOLOGIES.length - 1)) * 0.88;
    window.scrollTo({
      top: top + scrollable * ratio,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="sculptures"
      className="pointer-events-none relative min-h-[320vh] border-t border-white/[0.08] px-5 py-20 md:px-10"
    >
      <div className="sticky top-24 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Sticky Description Card */}
          <div className="pointer-events-auto rounded-2xl border border-white/10 bg-[#141414]/88 p-6 backdrop-blur-md lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3A39E]">
                {t.stack3d.eyebrow}
              </span>
              <span className="font-mono text-xs font-medium text-[#EDEDEA]">
                {String((displayIdx >= 0 ? displayIdx : activeIndex) + 1).padStart(2, '0')} / 08
              </span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#EDEDEA] md:text-4xl">
              {activeTech.name}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0C0C0C] px-3 py-1 text-xs font-medium text-[#EDEDEA]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: activeTech.accentColor }}
                />
                <span>{activeTech.learningStatus[locale]}</span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A39E]">
                {activeTech.category[locale]}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#A3A39E]">
              {activeTech.description[locale]}
            </p>

            {/* MaterialCraft PBR Telemetry */}
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-4">
              <div className="col-span-3 sm:col-span-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A3A39E]">
                  {t.stack3d.materialLabel}
                </p>
                <p className="mt-1 text-xs font-medium text-[#EDEDEA]">
                  {activeTech.materialName}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A3A39E]">
                  {t.stack3d.roughnessLabel}
                </p>
                <p className="mt-1 font-mono text-xs font-medium text-[#EDEDEA]">
                  {activeTech.roughness.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A3A39E]">
                  {t.stack3d.metallicLabel}
                </p>
                <p className="mt-1 font-mono text-xs font-medium text-[#EDEDEA]">
                  {activeTech.metallic.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Interactive Semicircle Index Buttons */}
            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
              {TECHNOLOGIES.map((tech, idx) => {
                const isSelected = tech.id === activeTech.id;
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => scrollToTech(idx)}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                      isSelected
                        ? 'bg-[#EDEDEA] font-semibold text-[#0C0C0C]'
                        : 'border border-white/10 bg-[#0C0C0C]/80 text-[#A3A39E] hover:border-white/30 hover:text-[#EDEDEA]'
                    }`}
                  >
                    {tech.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right side open for the semicircle 3D carousel */}
          <div className="hidden lg:col-span-7 lg:block" />
        </div>
      </div>
    </section>
  );
}
