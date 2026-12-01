import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { PointerController } from './PointerController';
import { SceneCamera } from './SceneCamera';
import { TechnologyTransition } from './TechnologyTransition';
import { motionStore } from '../../state/motionStore';

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Main 3D viewport wrapper with capped DPR, procedural studio Lightformers,
 * visibility-based frame pausing, and graceful WebGL fallback.
 */
export function InteractiveScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported] = useState(() => isWebGLAvailable());
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVis = entry.isIntersecting;
        motionStore.isSceneVisible = isVis;
        setVisible(isVis);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webglSupported) {
    return (
      <div className="fixed inset-0 -z-0 flex items-center justify-center bg-[#090a0d] pointer-events-none">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 text-center">
          <p className="font-display text-sm uppercase tracking-widest text-white/70">
            WebGL Unavailable
          </p>
          <p className="mt-1 text-xs text-white/45">
            Displaying simplified editorial layout.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 h-screen w-screen"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.05, 5.0], fov: 36, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        frameloop={visible ? 'always' : 'demand'}
      >
        <ambientLight intensity={0.28} />
        <directionalLight position={[4, 5, 6]} intensity={1.35} color="#ffffff" />
        <directionalLight position={[-5, -2, 3]} intensity={0.45} color="#b8c9ff" />
        <directionalLight position={[0, 4, -5]} intensity={0.7} color="#e2e8f0" />

        {/* Procedural studio environment (zero external network HDRI fetch) */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer
              form="rect"
              intensity={2.4}
              position={[0, 5, -9]}
              scale={[10, 5, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="circle"
              intensity={1.5}
              position={[-6, 2, 2]}
              scale={4}
              color="#dbeafe"
            />
            <Lightformer
              form="rect"
              intensity={1.1}
              position={[6, -1, 3]}
              scale={[6, 3, 1]}
              color="#f1f5f9"
            />
          </group>
        </Environment>

        <SceneCamera />
        <PointerController>
          <Suspense fallback={null}>
            <TechnologyTransition />
          </Suspense>
        </PointerController>
      </Canvas>
    </div>
  );
}
