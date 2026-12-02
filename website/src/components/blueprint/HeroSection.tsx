import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useLocale } from '../../state/localeStore';

export function HeroSection() {
  const { locale, t } = useLocale();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-between px-5 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24"
    >
      <div className="max-w-3xl">
        <div className="hero-stagger flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3A39E]">
            {t.hero.eyebrow}
          </span>
          {PROFILE.availability.isAvailable && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-3 py-1 text-xs font-medium text-[#EDEDEA]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>{PROFILE.availability[locale]}</span>
            </span>
          )}
        </div>

        <h1 className="hero-stagger mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#EDEDEA] sm:text-5xl lg:text-[3.75rem]">
          {t.hero.headline}
        </h1>

        <div className="hero-stagger mt-7 border-l border-white/20 pl-4">
          <p className="font-display text-lg font-semibold text-[#EDEDEA]">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#A3A39E]">
            <span>{PROFILE.role[locale]}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#EDEDEA]" />
              {PROFILE.location}
            </span>
          </p>
        </div>

        <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[#A3A39E]">
          {PROFILE.bio[locale]}
        </p>

        <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="inline-flex items-center gap-2 rounded-full bg-[#EDEDEA] px-5 py-2.5 text-sm font-semibold text-[#0C0C0C] transition-opacity hover:opacity-90"
          >
            <span>{t.hero.exploreProjects}</span>
            <ArrowDownRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141414] px-5 py-2.5 text-sm font-medium text-[#EDEDEA] transition-colors hover:border-white/40"
          >
            <span>{t.hero.getInTouch}</span>
            <ArrowUpRight className="h-4 w-4 text-[#A3A39E]" />
          </button>
        </div>
      </div>

      {/* Bottom minimalist metadata strip */}
      <div className="hero-stagger mt-16 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#A3A39E]">
            {t.hero.roleLabel}
          </p>
          <p className="mt-1 text-sm font-medium text-[#EDEDEA]">{t.hero.roleValue}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#A3A39E]">
            {t.hero.baseLabel}
          </p>
          <p className="mt-1 text-sm font-medium text-[#EDEDEA]">{PROFILE.location}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#A3A39E]">
            {t.hero.stackLabel}
          </p>
          <p className="mt-1 text-sm font-medium text-[#EDEDEA]">Laravel · Vue · Rust</p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#A3A39E]">
            {t.hero.craftLabel}
          </p>
          <p className="mt-1 text-sm font-medium text-[#EDEDEA]">{t.hero.craftValue}</p>
        </div>
      </div>
    </section>
  );
}
