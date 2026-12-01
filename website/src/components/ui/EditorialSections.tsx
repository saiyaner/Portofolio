import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import {
  CAREER_JOURNEY,
  ProjectItem,
  SELECTED_PROJECTS,
  TECHNOLOGIES,
} from '../../data/technologies';
import { setLocale, useLocale } from '../../state/localeStore';
import { motionStore, subscribeMotion } from '../../state/motionStore';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';
import { ProjectPreview } from './ProjectPreview';

type SectionKey =
  | 'intro'
  | 'transformation'
  | 'showcase'
  | 'composition'
  | 'career'
  | 'projects'
  | 'contact';

export function EditorialSections() {
  const [, setTick] = useState(0);
  const { locale, t } = useLocale();
  const [activeNav, setActiveNav] = useState<SectionKey>('intro');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    return subscribeMotion(() => setTick((n) => (n + 1) % 1000000));
  }, []);

  // Track active section in viewport for navbar highlight
  useEffect(() => {
    const sectionIds: SectionKey[] = [
      'intro',
      'transformation',
      'showcase',
      'composition',
      'career',
      'projects',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveNav(visible[0].target.id as SectionKey);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback if clipboard API is restricted
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToSection = (id: SectionKey) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeIndex = motionStore.activeTechIndex;
  const activeTech = TECHNOLOGIES[activeIndex] ?? TECHNOLOGIES[0];
  const heroTech = TECHNOLOGIES[0];
  const webglActive = motionStore.webglAvailable;

  const navItems: { id: SectionKey; label: string }[] = [
    { id: 'transformation', label: t.nav.material },
    { id: 'showcase', label: t.nav.sculptures },
    { id: 'composition', label: t.nav.collection },
    { id: 'career', label: t.nav.career },
    { id: 'projects', label: t.nav.projects },
  ];

  return (
    <div className="pointer-events-none relative z-10">
      {/* Top Gallery Header */}
      <header className="pointer-events-auto fixed left-0 right-0 top-0 z-30 border-b border-white/[0.08] bg-[#0b0d12]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 md:px-12">
          <a
            href="#intro"
            className="flex items-center gap-2.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f5f7]"
          >
            <span className="h-2 w-2 rounded-full bg-[#777BB4]" />
            <span>{PROFILE.brandName}</span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 text-[11px] font-medium uppercase tracking-[0.18em] md:flex"
          >
            {navItems.map((item) => {
              const isCurrent = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 transition-colors ${
                    isCurrent
                      ? 'text-[#f4f5f7]'
                      : 'text-[#a1a1aa] hover:text-[#f4f5f7]'
                  }`}
                >
                  {item.label}
                  {isCurrent && (
                    <span className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] rounded-full bg-[#f4f5f7]" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Bilingual Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full border border-white/15 bg-[#121620] p-0.5 text-[10px] font-semibold uppercase tracking-wider"
            >
              <button
                type="button"
                onClick={() => setLocale('id')}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  locale === 'id'
                    ? 'bg-[#f4f5f7] text-[#0b0d12]'
                    : 'text-[#a1a1aa] hover:text-[#f4f5f7]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  locale === 'en'
                    ? 'bg-[#f4f5f7] text-[#0b0d12]'
                    : 'text-[#a1a1aa] hover:text-[#f4f5f7]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className={`rounded-full border px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors ${
                activeNav === 'contact'
                  ? 'border-[#f4f5f7] bg-[#f4f5f7] text-[#0b0d12]'
                  : 'border-white/15 bg-[#121620] text-[#f4f5f7] hover:border-white/35'
              }`}
            >
              {t.nav.contact}
            </button>
          </div>
        </div>
      </header>

      {/* SCENE A — INTRODUCTION & OWNER IDENTITY */}
      <section
        id="intro"
        className="mx-auto flex min-h-screen max-w-7xl flex-col justify-between gap-12 px-6 pb-20 pt-28 md:px-12"
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <p className="stagger-intro text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4d4d8]">
              {t.hero.eyebrow}
            </p>
            <h1 className="stagger-intro mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#f4f5f7] md:text-5xl lg:text-6xl">
              {t.hero.headlineTop}
              <br />
              {t.hero.headlineBottom}
            </h1>
            <p className="stagger-intro mt-4 font-display text-base font-medium tracking-tight text-[#e4e4e7] md:text-lg">
              {PROFILE.fullName}
            </p>
            <p className="stagger-intro mt-2 max-w-xl text-sm leading-relaxed text-[#d4d4d8]">
              {PROFILE.bio[locale]}
            </p>

            <div className="stagger-intro pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
              {PROFILE.availability.isAvailable && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-[11px] font-medium text-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {PROFILE.availability[locale]}
                </span>
              )}
              <a
                href={PROFILE.cvPath}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#121620]/90 px-4 py-1.5 text-[11px] font-medium text-[#f4f5f7] transition-colors hover:border-white/40"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t.hero.downloadCv}</span>
              </a>
            </div>
          </div>

          <div className="stagger-intro flex flex-col gap-3.5 rounded-2xl border border-white/10 bg-[#121620]/80 p-5 backdrop-blur-md md:col-span-5 md:mt-2">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#a1a1aa]">
              <span>{t.hero.indexTitle}</span>
              <span>{t.hero.indexEdition}</span>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#d4d4d8]">
              <MapPin className="h-3.5 w-3.5 text-[#a1a1aa]" />
              <span>{PROFILE.location}</span>
            </div>

            <p className="text-xs leading-relaxed text-[#d4d4d8]">
              {PROFILE.role[locale]}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {['WebGL', 'Three.js', 'PBR Materials', 'GSAP Motion'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-[#0f1219] px-2.5 py-0.5 text-[11px] text-[#d4d4d8]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-6 md:flex-row md:items-end">
          <div className="stagger-intro grid grid-cols-3 gap-6 md:gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#a1a1aa]">
                {t.hero.statSculpturesLabel}
              </p>
              <p className="mt-1 font-display text-base font-semibold text-[#f4f5f7] md:text-lg">
                {t.hero.statSculpturesValue}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#a1a1aa]">
                {t.hero.statSurfaceLabel}
              </p>
              <p className="mt-1 font-display text-base font-semibold text-[#f4f5f7] md:text-lg">
                {t.hero.statSurfaceValue}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#a1a1aa]">
                {t.hero.statInteractionLabel}
              </p>
              <p className="mt-1 font-display text-base font-semibold text-[#f4f5f7] md:text-lg">
                {t.hero.statInteractionValue}
              </p>
            </div>
          </div>

          <div className="stagger-intro flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#d4d4d8]">
            <span>{t.hero.scrollCue}</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </section>

      {/* SCENE B — OBJECT TRANSFORMATION */}
      <section
        id="transformation"
        className="mx-auto flex min-h-[115vh] max-w-7xl items-center px-6 py-20 md:px-12"
      >
        <div className="editorial-reveal max-w-md space-y-5 rounded-2xl border border-white/10 bg-[#121620]/80 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4d4d8]">
              {t.material.eyebrow}
            </span>
            <Sparkles className="h-3.5 w-3.5 text-[#d4d4d8]" />
          </div>

          <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#f4f5f7] md:text-4xl">
            {t.material.titleTop}
            <br />
            {t.material.titleBottom}
          </h2>

          <p className="text-xs leading-relaxed text-[#d4d4d8] md:text-sm">
            {t.material.description}
          </p>

          <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/10 bg-[#0f1219] p-3.5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                {t.material.baseLabel}
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full border border-white/25"
                  style={{ backgroundColor: heroTech.accentColor }}
                />
                <span className="text-xs font-medium text-[#f4f5f7]">{heroTech.accentColor}</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                {t.material.roughnessLabel}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#f4f5f7]">
                {heroTech.roughness.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                {t.material.metallicLabel}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#f4f5f7]">
                {heroTech.metallic.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE C — TECHNOLOGY SHOWCASE (8 Technologies) */}
      <section id="showcase" className="relative mx-auto min-h-[300vh] max-w-7xl px-6 py-20 md:px-12">
        <div className="sticky top-24 grid grid-cols-1 gap-6 pb-20 md:grid-cols-12 md:items-start">
          {/* Left Showcase Detail Card */}
          <div className="rounded-2xl border border-white/10 bg-[#121620]/85 p-5 backdrop-blur-md md:col-span-5 md:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4d4d8]">
                {t.showcase.eyebrow}
              </span>
              <span className="font-display text-xs font-semibold text-[#f4f5f7]">
                {String(activeIndex + 1).padStart(2, '0')} / 08
              </span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.14] tracking-tight text-[#f4f5f7] transition-all duration-300 md:text-4xl">
              {activeTech.name}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0f1219] px-3 py-1 text-[11px] font-medium text-[#f4f5f7]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: activeTech.accentColor }}
                />
                {activeTech.learningStatus[locale]}
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                {activeTech.category[locale]}
              </span>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#d4d4d8] md:text-sm">
              {activeTech.description[locale]}
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-[#a1a1aa]">
              <span>{activeTech.materialName}</span>
              <span>
                R {activeTech.roughness.toFixed(2)} · M {activeTech.metallic.toFixed(2)}
              </span>
            </div>

            {!webglActive && (
              <p className="mt-3 text-[11px] text-[#a1a1aa]">{t.showcase.fallbackHint}</p>
            )}
          </div>

          {/* Right Vertical Exhibition Rail (WCAG AA contrast) */}
          <div className="hidden md:col-span-7 md:flex md:justify-end">
            <div className="flex flex-col gap-1.5 rounded-2xl border border-white/10 bg-[#121620]/75 p-3 backdrop-blur-md">
              {TECHNOLOGIES.map((tech, i) => {
                const isActive = i === activeIndex;
                return (
                  <div
                    key={tech.id}
                    className={`flex items-center justify-between gap-4 rounded-lg px-3 py-1.5 text-xs transition-all duration-300 ${
                      isActive
                        ? 'bg-white/[0.1] font-semibold text-[#f4f5f7]'
                        : 'text-[#a1a1aa]'
                    }`}
                  >
                    <span className="font-mono text-[11px]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="tracking-wide">{tech.name}</span>
                    <span
                      className="h-2 w-2 rounded-full transition-opacity duration-300"
                      style={{
                        backgroundColor: tech.accentColor,
                        opacity: isActive ? 1 : 0.45,
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SCENE D — OBJECT COMPOSITION */}
      <section
        id="composition"
        className="mx-auto flex min-h-screen max-w-7xl flex-col justify-between gap-12 px-6 pb-32 pt-28 md:px-12"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4 text-[11px] uppercase tracking-[0.22em] text-[#d4d4d8]">
          <span>{t.composition.eyebrow}</span>
          <span className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" />
            <span>
              {webglActive ? t.composition.activeCount : t.composition.staticCount}
            </span>
          </span>
        </div>

        <div className="editorial-reveal max-w-md rounded-2xl border border-white/10 bg-[#121620]/80 p-5 backdrop-blur-md">
          <h2 className="font-display text-2xl font-semibold leading-[1.12] tracking-tight text-[#f4f5f7] md:text-3xl">
            {t.composition.titleTop}
            <br />
            {t.composition.titleBottom}
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#d4d4d8] md:text-sm">
            {webglActive
              ? t.composition.description3d
              : t.composition.descriptionFallback}
          </p>
        </div>
      </section>

      {/* CAREER JOURNEY */}
      <section
        id="career"
        className="pointer-events-auto relative border-t border-white/10 bg-[#0b0d12]/90 px-6 py-24 backdrop-blur-md md:px-12"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:sticky md:top-28 md:col-span-4 md:self-start">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4d4d8]">
              <Briefcase className="h-3.5 w-3.5" />
              <span>{t.career.eyebrow}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#f4f5f7] md:text-4xl">
              {t.career.title}
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-[#d4d4d8] md:text-sm">
              {t.career.description}
            </p>
            <div className="mt-6 rounded-xl border border-white/10 bg-[#121620] p-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#a1a1aa]">
                {t.career.focusLabel}
              </p>
              <p className="mt-1 text-xs font-medium text-[#f4f5f7]">
                {t.career.focusValue}
              </p>
            </div>
          </div>

          <div className="relative space-y-6 border-l border-white/15 pl-5 md:col-span-8 md:pl-8">
            {CAREER_JOURNEY.map((item) => (
              <article
                key={item.id}
                className="editorial-reveal relative rounded-2xl border border-white/10 bg-[#121620]/90 p-5 transition-colors hover:border-white/25 md:p-6"
              >
                <span
                  className="absolute -left-[27px] top-7 h-3 w-3 rounded-full border-2 border-[#0b0d12] md:-left-[39px]"
                  style={{ backgroundColor: item.accentColor }}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium tracking-wider text-[#d4d4d8]">
                    {item.period[locale]}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                    {item.location}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#f4f5f7]">
                  {item.role[locale]}
                </h3>
                <p className="text-xs font-medium text-[#a1a1aa]">
                  {item.organization[locale]}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#d4d4d8] md:text-sm">
                  {item.summary[locale]}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
                  {item.highlights[locale].map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-xs text-[#f4f5f7]/90"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/50" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-[#0f1219] px-2.5 py-0.5 text-[11px] text-[#d4d4d8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE E — SELECTED PROJECTS WITH CASE STUDY MODAL */}
      <section
        id="projects"
        className="pointer-events-auto relative border-t border-white/10 bg-[#0f1219]/95 px-6 py-24 backdrop-blur-sm md:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="editorial-reveal flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4d4d8]">
                {t.projects.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#f4f5f7] md:text-5xl">
                {t.projects.title}
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#d4d4d8] md:text-sm">
              {t.projects.subtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SELECTED_PROJECTS.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${project.title} — ${t.projects.viewCaseStudy}`}
                className="editorial-reveal group flex cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-[#121620] p-5 transition-all duration-300 hover:border-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 md:p-6"
              >
                <div>
                  <ProjectPreview project={project} className="mb-5" />

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#a1a1aa]">{project.index}</span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#d4d4d8] transition-colors group-hover:text-white">
                      <span>{t.projects.viewCaseStudy}</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#d4d4d8] transition-all duration-300 group-hover:border-white group-hover:bg-[#f4f5f7] group-hover:text-[#0b0d12]">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#f4f5f7] md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                    {project.subtitle[locale]} · {project.year}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#d4d4d8] md:text-sm">
                    {project.summary[locale]}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-[#0f1219] px-2.5 py-0.5 text-[11px] text-[#d4d4d8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION & MINIMAL EDITORIAL FOOTER */}
      <section
        id="contact"
        className="pointer-events-auto relative border-t border-white/10 bg-[#0b0d12] px-6 pb-16 pt-24 md:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 rounded-2xl border border-white/10 bg-[#121620] p-6 md:grid-cols-12 md:p-10">
            <div className="md:col-span-7">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4d4d8]">
                {t.contact.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#f4f5f7] md:text-4xl">
                {t.contact.title}
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#d4d4d8]">
                {t.contact.subtitle}
              </p>

              {PROFILE.availability.isAvailable && (
                <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>{PROFILE.availability[locale]}</span>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 md:col-span-5">
              {/* Email + Copy button */}
              <div className="rounded-xl border border-white/10 bg-[#0f1219] p-4">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
                  {t.contact.emailLabel}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f5f7] transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#a1a1aa]" />
                    <span className="break-all">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121620] px-3 py-1 text-[11px] font-medium text-[#f4f5f7] transition-colors hover:border-white/35"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span className="text-emerald-300">{t.contact.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{t.contact.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Action Links: GitHub, Download CV, Optional LinkedIn */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0f1219] px-4 py-3 text-xs font-medium text-[#f4f5f7] transition-colors hover:border-white/35"
                >
                  <Github className="h-4 w-4" />
                  <span>{t.contact.githubLabel}</span>
                </a>

                <a
                  href={PROFILE.cvPath}
                  download
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#f4f5f7] px-4 py-3 text-xs font-semibold text-[#0b0d12] transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" />
                  <span>{t.contact.downloadCv}</span>
                </a>

                {PROFILE.linkedinUrl && (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0f1219] px-4 py-3 text-xs font-medium text-[#f4f5f7] transition-colors hover:border-white/35"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>{t.contact.linkedinLabel}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Minimal Editorial Footer */}
          <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#a1a1aa] md:flex-row md:items-center">
            <p>
              © {new Date().getFullYear()} {PROFILE.fullName} · {t.footer.rights}
            </p>
            <p>{PROFILE.location}</p>
          </footer>
        </div>
      </section>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
