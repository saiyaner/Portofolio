import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, MapPin } from 'lucide-react';
import { CAREER_JOURNEY } from '../../data/career';
import { PROFILE } from '../../data/profile';
import { useLocale } from '../../state/localeStore';

gsap.registerPlugin(ScrollTrigger);

export function CareerSection() {
  const { locale, t } = useLocale();
  const railRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const bar = progressRef.current;
    if (!rail || !bar) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      bar.style.transform = 'scaleY(1)';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rail,
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 0.8,
          },
        }
      );
    }, rail);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="career"
      className="border-t border-white/[0.08] bg-[#0C0C0C]/88 px-5 py-20 backdrop-blur-[2px] md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A3A39E]">
            <Briefcase className="h-3.5 w-3.5 text-[#EDEDEA]" />
            <span>{t.career.eyebrow}</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#EDEDEA] md:text-4xl">
            {t.career.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A3A39E]">
            {t.career.subtitle}
          </p>

          <div className="mt-6 space-y-4 rounded-2xl border border-white/[0.08] bg-[#141414] p-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A39E]">
                {t.career.focusLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#EDEDEA]">
                {t.career.focusValue}
              </p>
            </div>
            <div className="border-t border-white/[0.08] pt-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A39E]">
                {t.career.locationLabel}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#EDEDEA]">
                <MapPin className="h-3.5 w-3.5 text-[#A3A39E]" />
                <span>{PROFILE.location}</span>
              </p>
            </div>
          </div>
        </div>

        <div ref={railRef} className="relative pl-6 md:pl-10 lg:col-span-8">
          <div className="absolute bottom-2 left-0 top-2 w-[2px] bg-white/[0.08]" />
          <div
            ref={progressRef}
            className="absolute bottom-2 left-0 top-2 w-[2px] origin-top bg-[#EDEDEA]"
          />

          <div className="space-y-6">
            {CAREER_JOURNEY.map((item) => (
              <article
                key={item.id}
                className="relative rounded-2xl border border-white/[0.08] bg-[#141414] p-5 transition-colors hover:border-white/25 md:p-6"
              >
                <span className="absolute -left-[29px] top-7 h-3 w-3 rounded-full border-2 border-[#0C0C0C] bg-[#EDEDEA] md:-left-[45px]" />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#EDEDEA]">
                    {item.period[locale]}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A39E]">
                    {item.location}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold text-[#EDEDEA]">
                  {item.role[locale]}
                </h3>
                <p className="text-xs font-medium text-[#A3A39E]">
                  {item.organization[locale]}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#A3A39E]">
                  {item.summary[locale]}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-white/[0.08] pt-3">
                  {item.highlights[locale].map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#EDEDEA]/90 md:text-sm"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#EDEDEA]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-[#0C0C0C] px-2.5 py-0.5 font-mono text-[11px] text-[#EDEDEA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
