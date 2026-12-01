import { useEffect, useState } from 'react';
import { PROFILE } from '../../data/profile';

export function BlueprintPreloader() {
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (done) return;
    const t1 = window.setTimeout(() => setFading(true), 580);
    const t2 = window.setTimeout(() => setDone(true), 880);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0C0C0C] transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-56 space-y-3">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#A3A39E]">
          <span>{PROFILE.brandName}</span>
          <span className="text-[#EDEDEA]">01</span>
        </div>
        <div className="h-[1px] w-full overflow-hidden bg-white/10">
          <div className="h-full w-full origin-left animate-[scaleX_0.55s_ease-out_forwards] bg-[#EDEDEA]" />
        </div>
      </div>
    </div>
  );
}
