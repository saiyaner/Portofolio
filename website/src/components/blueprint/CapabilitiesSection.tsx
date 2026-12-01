import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CAPABILITY_PILLARS } from '../../data/capabilities';
import { useLocale } from '../../state/localeStore';

export function CapabilitiesSection() {
  const { locale, t } = useLocale();
  const [activeId, setActiveId] = useState<string>(CAPABILITY_PILLARS[0].id);

  const activePillar =
    CAPABILITY_PILLARS.find((p) => p.id === activeId) ?? CAPABILITY_PILLARS[0];

  return (
    <section
      id="system"
      className="border-t border-white/[0.08] bg-[#0C0C0C]/88 px-5 py-20 backdrop-blur-[2px] md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3A39E]">
            {t.capabilities.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#EDEDEA] md:text-4xl">
            {t.capabilities.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A3A39E] md:text-base">
            {t.capabilities.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {CAPABILITY_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-white/30 bg-[#141414]'
                      : 'border-white/[0.08] bg-[#141414]/55 hover:border-white/20 hover:bg-[#141414]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-medium ${
                          isSelected ? 'text-[#EDEDEA]' : 'text-[#A3A39E]'
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isSelected ? 'bg-[#EDEDEA]' : 'bg-white/15'
                        }`}
                      />
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-[#EDEDEA]">
                      {pillar.title[locale]}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A3A39E]">
                      {pillar.summary[locale]}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                    {pillar.stack.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/[0.08] bg-[#0C0C0C] px-2 py-0.5 font-mono text-[10px] text-[#A3A39E]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141414] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A39E]">
                  {t.capabilities.diagramLabel}
                </span>
                <span className="font-mono text-xs text-[#EDEDEA]">
                  #{activePillar.index}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold text-[#EDEDEA]">
                {activePillar.title[locale]}
              </h3>

              <div className="mt-5 space-y-3">
                {activePillar.flowNodes.map((node, idx) => (
                  <div key={node.step}>
                    <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0C0C0C] px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="rounded-md border border-white/15 bg-[#141414] px-2 py-1 font-mono text-[10px] font-medium text-[#EDEDEA]">
                          {node.step}
                        </span>
                        <div>
                          <p className="font-display text-sm font-semibold text-[#EDEDEA]">
                            {node.label[locale]}
                          </p>
                          <p className="text-xs text-[#A3A39E]">{node.detail[locale]}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[#A3A39E]" />
                    </div>
                    {idx < activePillar.flowNodes.length - 1 && (
                      <div className="ml-7 h-3 w-px bg-white/20" />
                    )}
                  </div>
                ))}
              </div>

              <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-4">
                {activePillar.deliverables[locale].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A3A39E]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EDEDEA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A39E]">
                {t.capabilities.stackLabel}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activePillar.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#0C0C0C] px-2.5 py-0.5 font-mono text-[11px] text-[#EDEDEA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
