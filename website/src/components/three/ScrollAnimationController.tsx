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
 * Each scene (A-E) scrubs its own section progress independently so the 3D
 * choreography always matches the exact section visible in the viewport.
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
      // Overall progress reference
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.1,
        onUpdate: (self) => {
          motionStore.scrollProgress = self.progress;
        },
      });

      // Scene A: #intro
      const introEl = document.querySelector('#intro');
      if (introEl) {
        ScrollTrigger.create({
          trigger: introEl,
          start: 'top top',
          end: 'bottom 45%',
          scrub: 1.0,
          onUpdate: (self) => {
            motionStore.introProgress = self.progress;
          },
          onEnter: () => setScene('A'),
          onEnterBack: () => setScene('A'),
        });
      }

      // Scene B: #transformation
      const transformEl = document.querySelector('#transformation');
      if (transformEl) {
        ScrollTrigger.create({
          trigger: transformEl,
          start: 'top 65%',
          end: 'bottom 40%',
          scrub: 1.0,
          onUpdate: (self) => {
            motionStore.transformProgress = self.progress;
          },
          onEnter: () => setScene('B'),
          onEnterBack: () => setScene('B'),
        });
      }

      // Scene C: #showcase (all 8 technologies PHP -> Arch Linux complete inside this section)
      const showcaseEl = document.querySelector('#showcase');
      if (showcaseEl) {
        ScrollTrigger.create({
          trigger: showcaseEl,
          start: 'top 40%',
          end: 'bottom 65%',
          scrub: 1.0,
          onUpdate: (self) => {
            const localP = self.progress;
            motionStore.showcaseProgress = localP;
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
          onEnter: () => setScene('C'),
          onEnterBack: () => setScene('C'),
        });
      }

      // Scene D: #composition (8-sculpture constellation)
      const compositionEl = document.querySelector('#composition');
      if (compositionEl) {
        ScrollTrigger.create({
          trigger: compositionEl,
          start: 'top 65%',
          end: 'bottom 40%',
          scrub: 1.0,
          onUpdate: (self) => {
            motionStore.compositionProgress = self.progress;
          },
          onEnter: () => setScene('D'),
          onEnterBack: () => setScene('D'),
        });
      }

      // Scene E: #career, #projects, #contact (pull composition softly into background)
      const careerEl = document.querySelector('#career');
      if (careerEl) {
        ScrollTrigger.create({
          trigger: careerEl,
          start: 'top 70%',
          end: 'bottom 20%',
          scrub: 1.0,
          onUpdate: (self) => {
            motionStore.outroProgress = self.progress;
          },
          onEnter: () => setScene('E'),
          onEnterBack: () => setScene('E'),
        });
      }

      const projectsEl = document.querySelector('#projects');
      if (projectsEl) {
        ScrollTrigger.create({
          trigger: projectsEl,
          start: 'top 60%',
          end: 'bottom 20%',
          onEnter: () => setScene('E'),
          onEnterBack: () => setScene('E'),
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
