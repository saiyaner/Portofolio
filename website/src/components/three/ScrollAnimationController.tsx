import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TECHNOLOGIES } from '../../data/technologies';
import { motionStore, notifyMotionUI, SceneId } from '../../state/motionStore';

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationControllerProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

/**
 * Connects native page scrolling to the 3D timeline via GSAP ScrollTrigger.
 * Never hijacks scrolling; scrubs motionStore.scrollProgress smoothly and
 * syncs the active Scene (A-E) directly to the visible editorial sections.
 */
export function ScrollAnimationController({
  containerRef,
}: ScrollAnimationControllerProps) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const setScene = (nextScene: SceneId) => {
      if (motionStore.scene !== nextScene) {
        motionStore.scene = nextScene;
        notifyMotionUI();
      }
    };

    const ctx = gsap.context(() => {
      // Master timeline progress for 3D camera & sculpture interpolation
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.1,
        onUpdate: (self) => {
          motionStore.scrollProgress = self.progress;
        },
      });

      // Exact section-to-scene synchronization for A, B, C, D, E HUD
      const sceneTriggers: { selector: string; scene: SceneId }[] = [
        { selector: '#intro', scene: 'A' },
        { selector: '#transformation', scene: 'B' },
        { selector: '#showcase', scene: 'C' },
        { selector: '#composition', scene: 'D' },
        { selector: '#career', scene: 'E' },
        { selector: '#projects', scene: 'E' },
        { selector: '#contact', scene: 'E' },
      ];

      sceneTriggers.forEach(({ selector, scene }) => {
        const target = document.querySelector(selector);
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setScene(scene),
          onEnterBack: () => setScene(scene),
        });
      });

      // Technology Showcase scrub synced directly to #showcase scroll progress
      const showcaseEl = document.querySelector('#showcase');
      if (showcaseEl) {
        ScrollTrigger.create({
          trigger: showcaseEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.1,
          onUpdate: (self) => {
            const localP = self.progress;
            const floatIdx = Math.min(
              TECHNOLOGIES.length - 1,
              (localP / 0.86) * (TECHNOLOGIES.length - 1)
            );
            motionStore.techFloatIndex = floatIdx;
            const nextTechIdx = Math.round(floatIdx);
            if (nextTechIdx !== motionStore.activeTechIndex) {
              motionStore.activeTechIndex = nextTechIdx;
              notifyMotionUI();
            }
          },
        });
      }

      // Staggered typography reveal for Scene A introduction
      if (!motionStore.reducedMotion) {
        gsap.from('.stagger-intro', {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // Subtle transform reveal on scroll (never hides text at opacity 0)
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
