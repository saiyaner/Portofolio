import { useEffect, useState } from 'react';
import { Locale, TRANSLATIONS } from '../data/i18n';

const STORAGE_KEY = 'portfolio_locale';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'id' || saved === 'en') return saved;
  return 'en';
}

let currentLocale: Locale = getInitialLocale();
const listeners = new Set<() => void>();

export function setLocale(next: Locale): void {
  if (next === currentLocale) return;
  currentLocale = next;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, next);
  }
  listeners.forEach((fn) => fn());
}

export function useLocale() {
  const [locale, setLocal] = useState<Locale>(currentLocale);

  useEffect(() => {
    const sync = () => setLocal(currentLocale);
    listeners.add(sync);
    return () => {
      listeners.delete(sync);
    };
  }, []);

  return {
    locale,
    setLocale,
    t: TRANSLATIONS[locale],
  };
}
