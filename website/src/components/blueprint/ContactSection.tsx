import { useState } from 'react';
import { ArrowUp, Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useBaliTime } from '../../hooks/useBaliTime';
import { useLocale } from '../../state/localeStore';

export function ContactSection() {
  const { locale, t } = useLocale();
  const baliTime = useBaliTime();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      className="border-t border-white/[0.08] bg-[#0C0C0C]/92 px-5 pb-14 pt-20 backdrop-blur-[2px] md:px-10 md:pt-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 rounded-2xl border border-white/[0.08] bg-[#141414] p-6 md:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3A39E]">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#EDEDEA] md:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#A3A39E] md:text-base">
              {t.contact.subtitle}
            </p>

            {PROFILE.availability.isAvailable && (
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0C0C0C] px-4 py-1.5 text-xs font-medium text-[#EDEDEA]">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{PROFILE.availability[locale]}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="rounded-xl border border-white/[0.08] bg-[#0C0C0C] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A39E]">
                {t.contact.emailLabel}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#EDEDEA] transition-opacity hover:opacity-80"
                >
                  <Mail className="h-4 w-4 text-[#A3A39E]" />
                  <span className="break-all">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#141414] px-3 py-1 text-xs font-medium text-[#EDEDEA] transition-colors hover:border-white/40"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">{t.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#A3A39E]" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0C0C0C] px-4 py-3 text-xs font-medium text-[#EDEDEA] transition-colors hover:border-white/40"
              >
                <Github className="h-4 w-4" />
                <span>{t.contact.githubLabel}</span>
              </a>

              <a
                href={PROFILE.cvPath}
                download
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#EDEDEA] px-4 py-3 text-xs font-semibold text-[#0C0C0C] transition-opacity hover:opacity-90"
              >
                <Download className="h-4 w-4" />
                <span>{t.contact.downloadCv}</span>
              </a>

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0C0C0C] px-4 py-3 text-xs font-medium text-[#EDEDEA] transition-colors hover:border-white/40"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>{t.contact.linkedinLabel}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#A3A39E] md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} · {t.footer.rights}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <span className="font-mono text-[11px] text-[#EDEDEA]">
              {PROFILE.location} · {baliTime} WITA
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#EDEDEA] transition-opacity hover:opacity-75"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
