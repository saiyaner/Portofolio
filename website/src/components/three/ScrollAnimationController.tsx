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
 * Connects native page scrolling to the 3D background & circular 3D Stack
 * via GSAP ScrollTrigger with smooth reversible scrubbing (up & down).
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
      const sceneTriggers: { selector: string; scene: SceneId }[] = [
        { selector: '#about', scene: 'A' },
        { selector: '#system', scene: 'B' },
        { selector: '#sculptures', scene: 'C' },
        { selector: '#projects', scene: 'D' },
        { selector: '#career', scene: 'E' },
        { selector: '#contact', scene: 'E' },
      ];

      sceneTriggers.forEach(({ selector, scene }) => {
        const target = document.querySelector(selector);
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setScene(scene),
          onEnterBack: () => setScene(scene),
        });
      });

      const sculpturesEl = document.querySelector('#sculptures');
      if (sculpturesEl) {
        // Smoothly gather scattered 3D models into the circle ONLY when #sculptures enters
        ScrollTrigger.create({
          trigger: sculpturesEl,
          start: 'top 75%',
          end: 'top 20%',
          scrub: 1.4,
          onUpdate: (self) => {
            motionStore.circleBlend = self.progress;
          },
        });

        // Smoothly disperse circle back out when scrolling past #sculptures into #projects
        ScrollTrigger.create({
          trigger: sculpturesEl,
          start: 'bottom 75%',
          end: 'bottom 20%',
          scrub: 1.4,
          onUpdate: (self) => {
            motionStore.outroProgress = self.progress;
          },
        });

        // Rotate the 360-degree circle starting from PHP (0) -> Arch Linux (7)
        ScrollTrigger.create({
          trigger: sculpturesEl,
          start: 'top 25%',
          end: 'bottom 70%',
          scrub: 1.4,
          onUpdate: (self) => {
            const localP = self.progress;
            motionStore.showcaseProgress = localP;
            const floatIdx = Math.min(
              TECHNOLOGIES.length - 1,
              (localP / 0.9) * (TECHNOLOGIES.length - 1)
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
    }, el);

    return () => ctx.revert();
  }, [containerRef]);

  return null;
}
