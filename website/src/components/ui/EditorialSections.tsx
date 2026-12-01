import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Briefcase, Layers, Sparkles } from 'lucide-react';
import { CAREER_JOURNEY, SELECTED_PROJECTS, TECHNOLOGIES } from '../../data/technologies';
import { motionStore, subscribeMotion } from '../../state/motionStore';

export function EditorialSections() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return subscribeMotion(() => setTick((t) => (t + 1) % 1000000));
  }, []);

  const activeIndex = motionStore.activeTechIndex;
  const activeTech = TECHNOLOGIES[activeIndex] ?? TECHNOLOGIES[0];
  const heroTech = TECHNOLOGIES[0];

  return (
    <div className="pointer-events-none relative z-10">
      {/* Top Minimal Gallery Header */}
      <header className="pointer-events-auto fixed left-0 right-0 top-0 z-30 border-b border-white/[0.06] bg-[#0b0d12]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          <a
            href="#intro"
            className="flex items-center gap-2.5 font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#f4f5f7]"
          >
            <span className="h-2 w-2 rounded-full bg-[#777BB4]" />
            <span>Studio / 01</span>
          </a>

          <nav className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-[0.18em] text-[#9aa3b2] md:flex">
            <a href="#transformation" className="transition-colors hover:text-[#f4f5f7]">
              Material
            </a>
            <a href="#showcase" className="transition-colors hover:text-[#f4f5f7]">
              Sculptures
            </a>
            <a href="#composition" className="transition-colors hover:text-[#f4f5f7]">
              Collection
            </a>
            <a href="#career" className="transition-colors hover:text-[#f4f5f7]">
              Career
            </a>
            <a href="#projects" className="transition-colors hover:text-[#f4f5f7]">
              Projects
            </a>
          </nav>

          <a
            href="#projects"
            className="rounded-full border border-white/10 bg-[#121620] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f4f5f7] transition-colors hover:border-white/25"
          >
            Selected Work
          </a>
        </div>
      </header>

      {/* SCENE A — INTRODUCTION */}
      <section
        id="intro"
        className="mx-auto flex min-h-screen max-w-7xl flex-col justify-between gap-12 px-6 pb-20 pt-28 md:px-12"
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <p className="stagger-intro text-[11px] font-medium uppercase tracking-[0.24em] text-[#9aa3b2]">
              Creative Developer Portfolio · Digital Exhibition
            </p>
            <h1 className="stagger-intro mt-4 font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#f4f5f7] md:text-5xl lg:text-6xl">
              Sculpted
              <br />
              Engineering.
            </h1>
          </div>

          <div className="stagger-intro flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#121620]/70 p-5 backdrop-blur-md md:col-span-5 md:mt-2">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#5d6575]">
              <span>Exhibition Index</span>
              <span>2026 Edition</span>
            </div>
            <p className="text-xs leading-relaxed text-[#9aa3b2]">
              Interactive 3D motion portfolio showcasing eight programming technologies crafted as
              tactile satin-enamel and anodized sculptures.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['WebGL', 'Three.js', 'PBR Materials', 'GSAP Motion'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/[0.08] bg-[#0f1219] px-2.5 py-0.5 text-[10px] text-[#9aa3b2]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/[0.07] pt-6 md:flex-row md:items-end">
          <div className="stagger-intro grid grid-cols-3 gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#5d6575]">Sculptures</p>
              <p className="mt-1 font-display text-lg font-semibold text-[#f4f5f7]">08 Models</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#5d6575]">Surface</p>
              <p className="mt-1 font-display text-lg font-semibold text-[#f4f5f7]">Satin PBR</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#5d6575]">Interaction</p>
              <p className="mt-1 font-display text-lg font-semibold text-[#f4f5f7]">Pointer + Scroll</p>
            </div>
          </div>

          <div className="stagger-intro flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9aa3b2]">
            <span>Scroll to explore</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </section>

      {/* SCENE B — OBJECT TRANSFORMATION */}
      <section
        id="transformation"
        className="mx-auto flex min-h-[115vh] max-w-7xl items-center px-6 py-20 md:px-12"
      >
        <div className="editorial-reveal max-w-md space-y-5 rounded-2xl border border-white/[0.08] bg-[#121620]/75 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9aa3b2]">
              01 / Material &amp; Form
            </span>
            <Sparkles className="h-3.5 w-3.5 text-[#9aa3b2]" />
          </div>

          <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#f4f5f7] md:text-4xl">
            Tactile surfaces
            <br />
            in motion.
          </h2>

          <p className="text-xs leading-relaxed text-[#9aa3b2] md:text-sm">
            Every emblem is authored as an independent glTF sculpture with custom procedural PBR
            maps—micro-grain normals, calibrated satin roughness, and subtle anodized or ceramic
            metallicity.
          </p>

          {/* Material Swatch Card */}
          <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/[0.07] bg-[#0f1219] p-3.5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#5d6575]">Base</p>
              <div className="mt-1.5 flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full border border-white/20"
                  style={{ backgroundColor: heroTech.accentColor }}
                />
                <span className="text-xs font-medium text-[#f4f5f7]">{heroTech.accentColor}</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#5d6575]">Roughness</p>
              <p className="mt-1.5 text-xs font-medium text-[#f4f5f7]">
                {heroTech.roughness.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#5d6575]">Metallic</p>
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
          <div className="rounded-2xl border border-white/[0.08] bg-[#121620]/80 p-5 backdrop-blur-md md:col-span-5 md:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9aa3b2]">
                02 / Technology Showcase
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
                {activeTech.learningStatus}
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#5d6575]">
                {activeTech.category}
              </span>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#9aa3b2] md:text-sm">
              {activeTech.description}
            </p>

            {/* Material Readout */}
            <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 text-[11px] text-[#9aa3b2]">
              <span>{activeTech.materialName}</span>
              <span>
                R {activeTech.roughness.toFixed(2)} · M {activeTech.metallic.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Right Vertical Exhibition Rail */}
          <div className="hidden md:col-span-7 md:flex md:justify-end">
            <div className="flex flex-col gap-2 rounded-2xl border border-white/[0.07] bg-[#121620]/60 p-3 backdrop-blur-md">
              {TECHNOLOGIES.map((t, i) => {
                const isActive = i === activeIndex;
                return (
                  <div
                    key={t.id}
                    className={`flex items-center justify-between gap-4 rounded-lg px-3 py-1.5 text-[11px] transition-all duration-300 ${
                      isActive ? 'bg-white/[0.08] text-[#f4f5f7]' : 'text-[#5d6575]'
                    }`}
                  >
                    <span className="font-mono text-[10px]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-medium tracking-wide">{t.name}</span>
                    <span
                      className="h-1.5 w-1.5 rounded-full transition-opacity duration-300"
                      style={{
                        backgroundColor: t.accentColor,
                        opacity: isActive ? 1 : 0.25,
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
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-4 text-[11px] uppercase tracking-[0.22em] text-[#5d6575]">
          <span>03 / Spatial Composition</span>
          <span className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" />
            <span>8 Sculptures Active</span>
          </span>
        </div>

        <div className="editorial-reveal max-w-md rounded-2xl border border-white/[0.08] bg-[#121620]/75 p-5 backdrop-blur-md">
          <h2 className="font-display text-2xl font-semibold leading-[1.12] tracking-tight text-[#f4f5f7] md:text-3xl">
            Eight disciplines,
            <br />
            one cohesive stack.
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#9aa3b2] md:text-sm">
            Hover over any sculpture in the constellation to inspect its surface finish and
            engineering role.
          </p>
        </div>
      </section>

      {/* CAREER JOURNEY — PERJALANAN KARIR */}
      <section
        id="career"
        className="pointer-events-auto relative border-t border-white/[0.08] bg-[#0b0d12]/85 px-6 py-24 backdrop-blur-md md:px-12"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:sticky md:top-28 md:col-span-4 md:self-start">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#9aa3b2]">
              <Briefcase className="h-3.5 w-3.5" />
              <span>04 / Perjalanan Karir</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#f4f5f7] md:text-4xl">
              Career Journey.
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-[#9aa3b2] md:text-sm">
              Evolusi rekayasa perangkat lunak dari eksplorasi sistem Linux &amp; scripting hingga
              arsitektur backend, DevOps, dan pengalaman web 3D interaktif.
            </p>
            <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#121620] p-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#5d6575]">
                Current Focus
              </p>
              <p className="mt-1 text-xs font-medium text-[#f4f5f7]">
                Creative Systems, PBR Tooling &amp; Full-Stack Architecture
              </p>
            </div>
          </div>

          <div className="relative space-y-6 border-l border-white/[0.08] pl-5 md:col-span-8 md:pl-8">
            {CAREER_JOURNEY.map((item) => (
              <article
                key={item.id}
                className="editorial-reveal relative rounded-2xl border border-white/[0.08] bg-[#121620]/90 p-5 transition-colors hover:border-white/20 md:p-6"
              >
                <span
                  className="absolute -left-[27px] top-7 h-3 w-3 rounded-full border-2 border-[#0b0d12] md:-left-[39px]"
                  style={{ backgroundColor: item.accentColor }}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-[#9aa3b2]">
                    {item.period}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#5d6575]">
                    {item.location}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#f4f5f7]">
                  {item.role}
                </h3>
                <p className="text-xs font-medium text-[#9aa3b2]">{item.organization}</p>

                <p className="mt-3 text-xs leading-relaxed text-[#9aa3b2] md:text-sm">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-3">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-xs text-[#f4f5f7]/80"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.08] bg-[#0f1219] px-2.5 py-0.5 text-[10px] text-[#9aa3b2]"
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

      {/* SCENE E — SELECTED PROJECTS */}
      <section
        id="projects"
        className="pointer-events-auto relative min-h-screen border-t border-white/[0.08] bg-[#0f1219]/95 px-6 pb-24 pt-24 backdrop-blur-sm md:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="editorial-reveal flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9aa3b2]">
                05 / Selected Works
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#f4f5f7] md:text-5xl">
                Selected Projects
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#9aa3b2] md:text-sm">
              Systems, procedural tooling, and kinetic web experiences built across the stack.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SELECTED_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="editorial-reveal group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121620] p-6 transition-all duration-300 hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs text-[#5d6575]">{project.index}</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#9aa3b2] transition-all duration-300 group-hover:border-white group-hover:bg-[#f4f5f7] group-hover:text-[#0b0d12]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#f4f5f7] md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#5d6575]">
                    {project.subtitle} · {project.year}
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-[#9aa3b2] md:text-sm">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.08] bg-[#0f1219] px-2.5 py-0.5 text-[11px] text-[#9aa3b2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#5d6575] md:flex-row md:items-center">
            <p>Interactive 3D Motion Experience · MaterialCraft PBR Collection</p>
            <p>PHP · Rust · Java · Python · Laravel · Vue.js · Docker · Arch Linux</p>
          </footer>
        </div>
      </section>
    </div>
  );
}
