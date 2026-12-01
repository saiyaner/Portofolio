import { useEffect, useState } from 'react';
import { PROFILE } from '../../data/profile';
import { useBaliTime } from '../../hooks/useBaliTime';
import { setLocale, useLocale } from '../../state/localeStore';

export type NavSectionId = 'about' | 'system' | 'sculptures' | 'projects' | 'career' | 'contact';

export function Navbar() {
  const { locale, t } = useLocale();
  const baliTime = useBaliTime();
  const [active, setActive] = useState<NavSectionId>('about');

  useEffect(() => {
    const ids: NavSectionId[] = ['about', 'system', 'sculptures', 'projects', 'career', 'contact'];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (els.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActive(visible[0].target.id as NavSectionId);
        }
      },
      { rootMargin: '-22% 0px -50% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks: { id: NavSectionId; label: string }[] = [
    { id: 'about', label: t.nav.about },
    { id: 'system', label: t.nav.system },
    { id: 'sculptures', label: t.nav.sculptures },
    { id: 'projects', label: t.nav.projects },
    { id: 'career', label: t.nav.career },
  ];

  const scrollTo = (id: NavSectionId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0C0C0C]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 md:px-10">
        {/* Left: Brand + Live Bali Clock */}
        <div className="flex items-center gap-3">
          <a
            href="#about"
            className="font-display text-sm font-semibold tracking-tight text-[#EDEDEA]"
          >
            {PROFILE.brandName}
          </a>
          <span className="hidden items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#141414] px-2.5 py-0.5 font-mono text-[11px] text-[#A3A39E] sm:inline-flex">
            <span>{PROFILE.timezoneLabel}</span>
            <span className="text-[#EDEDEA]">{baliTime}</span>
          </span>
        </div>

        {/* Center: Active-tracked Section Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 text-xs font-medium md:flex"
        >
          {navLinks.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 transition-colors ${
                  isActive
                    ? 'text-[#EDEDEA]'
                    : 'text-[#A3A39E] hover:text-[#EDEDEA]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] rounded-full bg-[#EDEDEA]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: ID | EN Toggle + Contact CTA */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-white/10 bg-[#141414] p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLocale('id')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === 'id'
                  ? 'bg-[#EDEDEA] font-semibold text-[#0C0C0C]'
                  : 'text-[#A3A39E] hover:text-[#EDEDEA]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === 'en'
                  ? 'bg-[#EDEDEA] font-semibold text-[#0C0C0C]'
                  : 'text-[#A3A39E] hover:text-[#EDEDEA]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              active === 'contact'
                ? 'border-[#EDEDEA] bg-[#EDEDEA] text-[#0C0C0C]'
                : 'border-white/15 bg-[#141414] text-[#EDEDEA] hover:border-white/40'
            }`}
          >
            {t.nav.contact}
          </button>
        </div>
      </div>
    </header>
  );
}
