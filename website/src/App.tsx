import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BlueprintPreloader } from './components/blueprint/BlueprintPreloader';
import { CapabilitiesSection } from './components/blueprint/CapabilitiesSection';
import { CareerSection } from './components/blueprint/CareerSection';
import { ContactSection } from './components/blueprint/ContactSection';
import { HeroSection } from './components/blueprint/HeroSection';
import { Navbar } from './components/blueprint/Navbar';
import { SculptureShowcaseSection } from './components/blueprint/SculptureShowcaseSection';
import { SelectedWorksSection } from './components/blueprint/SelectedWorksSection';
import { ScrollAnimationController } from './components/three/ScrollAnimationController';
import { Semicircle3DBackground } from './components/three/Semicircle3DBackground';

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#0C0C0C] text-[#EDEDEA]">
      <Semicircle3DBackground />
      <ScrollAnimationController containerRef={rootRef} />
      <BlueprintPreloader />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <CapabilitiesSection />
        <SculptureShowcaseSection />
        <SelectedWorksSection />
        <CareerSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
