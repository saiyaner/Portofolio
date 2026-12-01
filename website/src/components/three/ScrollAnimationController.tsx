import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TECHNOLOGIES } from '../../data/technologies';
import {
  deriveSceneFromProgress,
  motionStore,
  notifyMotionUI,
} from '../../state/motionStore';

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationControllerProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

/**
 * Connects native page scrolling to the 3D timeline via GSAP ScrollTrigger.
 * Never hijacks scrolling; scrubs motionStore.scrollProgress smoothly and
 * only notifies React UI when discrete scene or technology index changes.
 */
export function ScrollAnimationController({
  containerRef,
}: ScrollAnimationControllerProps) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.1,
        onUpdate: (self) => {
          const p = self.progress;
          motionStore.scrollProgress = p;

          const nextScene = deriveSceneFromProgress(p);
          let nextTechIdx = motionStore.activeTechIndex;

          if (p >= 0.28 && p < 0.66) {
            const localP = (p - 0.28) / 0.38;
            const floatIdx = Math.min(
              TECHNOLOGIES.length - 1,
              (localP / 0.86) * (TECHNOLOGIES.length - 1)
            );
            motionStore.techFloatIndex = floatIdx;
            nextTechIdx = Math.round(floatIdx);
          } else if (p < 0.28) {
            motionStore.techFloatIndex = 0;
            nextTechIdx = 0;
          } else {
            motionStore.techFloatIndex = TECHNOLOGIES.length - 1;
            nextTechIdx = TECHNOLOGIES.length - 1;
          }

          if (
            nextScene !== motionStore.scene ||
            nextTechIdx !== motionStore.activeTechIndex
          ) {
            motionStore.scene = nextScene;
            motionStore.activeTechIndex = nextTechIdx;
            notifyMotionUI();
          }
        },
      });

      // Staggered typography reveal for Scene A introduction
      if (!motionStore.reducedMotion) {
        gsap.from('.stagger-intro', {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }

      // Editorial section reveals on scroll (subtle transform without hiding text)
      gsap.utils.toArray<HTMLElement>('.editorial-reveal').forEach((section) => {
        if (motionStore.reducedMotion) return;
        gsap.from(section, {
          y: 14,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, [containerRef]);

  return null;
}
