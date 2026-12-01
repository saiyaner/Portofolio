import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { PointerController } from './PointerController';
import { SceneCamera } from './SceneCamera';
import { TechnologyTransition } from './TechnologyTransition';
import { TECHNOLOGIES } from '../../data/technologies';
import { motionStore, notifyMotionUI, subscribeMotion } from '../../state/motionStore';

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
 * Editorial CSS/SVG fallback visual when WebGL is unavailable.
 * Positioned on the right half on desktop so it never overlaps left-side showcase cards.
 */
function EditorialFallbackVisual() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return subscribeMotion(() => setTick((t) => (t + 1) % 1000000));
  }, []);

  const activeTech = TECHNOLOGIES[motionStore.activeTechIndex] ?? TECHNOLOGIES[0];
  const scene = motionStore.scene;

  if (scene === 'E') return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center md:justify-end md:pr-[12vw]"
      aria-hidden="true"
    >
      <div className="relative flex h-64 w-64 items-center justify-center opacity-55 transition-all duration-700 md:h-80 md:w-80 md:opacity-85">
        <div
          className="absolute inset-0 rounded-full opacity-25 blur-3xl transition-colors duration-700"
          style={{ backgroundColor: activeTech.accentColor }}
        />
        <svg viewBox="0 0 240 240" className="relative h-full w-full">
          <defs>
            <linearGradient id="fallback-ring" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={activeTech.accentColor} stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <circle
            cx="120"
            cy="120"
            r="96"
            fill="none"
            stroke="url(#fallback-ring)"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <circle
            cx="120"
            cy="120"
            r="68"
            fill="#121620"
            fillOpacity="0.55"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <polygon
            points="120,42 188,81 188,159 120,198 52,159 52,81"
            fill="none"
            stroke={activeTech.accentColor}
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </svg>
        <div className="absolute flex flex-col items-center text-center">
          <span
            className="h-2.5 w-2.5 rounded-full transition-colors duration-500"
            style={{ backgroundColor: activeTech.accentColor }}
          />
          <span className="mt-2 font-display text-xl font-bold tracking-tight text-[#f4f5f7]">
            {scene === 'D' ? '08' : activeTech.name}
          </span>
          <span className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#a1a1aa]">
            {scene === 'D' ? 'Stack Constellation' : activeTech.materialName}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Main 3D viewport wrapper with capped DPR, procedural studio Lightformers,
 * visibility-based frame pausing, and editorial WebGL fallback.
 */
export function InteractiveScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported] = useState(() => isWebGLAvailable());
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    motionStore.webglAvailable = webglSupported;
    notifyMotionUI();
  }, [webglSupported]);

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
    return <EditorialFallbackVisual />;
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
