import { useRef } from 'react';
import { InteractiveScene } from './components/three/InteractiveScene';
import { ScrollAnimationController } from './components/three/ScrollAnimationController';
import { AmbientBackdrop } from './components/ui/AmbientBackdrop';
import { EditorialSections } from './components/ui/EditorialSections';
import { ObjectInformation } from './components/ui/ObjectInformation';

export function App() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <main ref={scrollContainerRef} className="editorial-grid relative min-h-screen bg-[#0b0d12]">
      <AmbientBackdrop />
      <InteractiveScene />
      <ScrollAnimationController containerRef={scrollContainerRef} />
      <EditorialSections />
      <ObjectInformation />
    </main>
  );
}

export default App;
