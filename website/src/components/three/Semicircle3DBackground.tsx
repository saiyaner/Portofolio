import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { TECHNOLOGIES, TechnologyItem } from '../../data/technologies';
import { motionStore, notifyMotionUI, subscribeMotion } from '../../state/motionStore';
import { PointerController } from './PointerController';
import { SculpturalObject } from './SculpturalObject';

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

// Freely scattered spatial positions across the entire viewport before entering 3D Stack
const SCATTER_SLOTS: { pos: [number, number, number]; rot: [number, number, number]; scale: number }[] = [
  { pos: [-3.1, 1.5, -2.6], rot: [0.15, 0.45, -0.08], scale: 0.56 },   // PHP
  { pos: [3.2, 1.4, -2.2], rot: [-0.1, -0.4, 0.08], scale: 0.54 },    // Rust
  { pos: [-3.5, -1.35, -3.1], rot: [0.12, 0.5, 0.06], scale: 0.52 },   // Java
  { pos: [2.6, -1.55, -2.4], rot: [-0.12, -0.35, -0.06], scale: 0.55 },// Python
  { pos: [0.4, 2.05, -4.1], rot: [0.2, 0.15, 0.04], scale: 0.46 },     // Laravel
  { pos: [-1.45, -1.85, -3.5], rot: [-0.15, 0.25, -0.05], scale: 0.48 },// Vue.js
  { pos: [3.85, -0.1, -3.8], rot: [0.05, -0.55, 0.05], scale: 0.5 },   // Docker
  { pos: [-0.9, 0.55, -4.6], rot: [0.08, -0.2, -0.04], scale: 0.45 },  // Arch Linux
];

function easeInOutCubic(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

interface CircleItemProps {
  tech: TechnologyItem;
  index: number;
  isMobile: boolean;
}

function ScatteredToCircleSculpture({ tech, index, isMobile }: CircleItemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const initialized = useRef(false);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;

    const scatter = SCATTER_SLOTS[index % SCATTER_SLOTS.length];
    const spreadX = isMobile ? 0.55 : 1.0;
    const spreadY = isMobile ? 0.72 : 1.0;

    // Gentle organic drift while freely scattered
    const elapsed = state.clock.getElapsedTime();
    const driftX = motionStore.reducedMotion ? 0 : Math.sin(elapsed * 0.35 + index * 1.4) * 0.18;
    const driftY = motionStore.reducedMotion ? 0 : Math.cos(elapsed * 0.42 + index * 1.1) * 0.16;

    const sx = scatter.pos[0] * spreadX + driftX;
    const sy = scatter.pos[1] * spreadY + driftY;
    const sz = scatter.pos[2];
    const srx = scatter.rot[0];
    const sry = scatter.rot[1] + (motionStore.reducedMotion ? 0 : Math.sin(elapsed * 0.25 + index) * 0.12);
    const srz = scatter.rot[2];
    const sScale = scatter.scale * (isMobile ? 0.8 : 1.0);

    // 360-degree circle arrangement in 3D Stack (#sculptures), starting at PHP (index 0)
    const floatIdx = motionStore.techFloatIndex;
    const count = TECHNOLOGIES.length;
    const theta = ((index - floatIdx) / count) * Math.PI * 2;
    const radius = isMobile ? 1.85 : 2.45;
    const centerX = isMobile ? 0 : 1.7;
    const centerZ = isMobile ? -2.4 : -2.8;

    const cx = centerX + Math.sin(theta) * radius;
    const cz = centerZ + Math.cos(theta) * radius;
    const cy = isMobile ? 0.55 : 0.05;
    const cry = -theta * 0.45 + 0.1;

    // Front-most item on the circle is larger & clear, back items are smaller with spacing
    const frontFactor = (Math.cos(theta) + 1) * 0.5; // 1 at front, 0 at back
    const cScale = THREE.MathUtils.lerp(0.22, isMobile ? 0.44 : 0.52, frontFactor);

    // Smooth reversible blend: 0 = scattered, 1 = circle in #sculptures, 0 again after #sculptures
    const enterBlend = easeInOutCubic(motionStore.circleBlend);
    const exitBlend = easeInOutCubic(motionStore.outroProgress);
    const circleWeight = enterBlend * (1 - exitBlend);

    const tx = THREE.MathUtils.lerp(sx, cx, circleWeight);
    const ty = THREE.MathUtils.lerp(sy, cy, circleWeight);
    const tz = THREE.MathUtils.lerp(sz, cz, circleWeight);
    const trx = THREE.MathUtils.lerp(srx, 0, circleWeight);
    const tryY = THREE.MathUtils.lerp(sry, cry, circleWeight);
    const trz = THREE.MathUtils.lerp(srz, 0, circleWeight);
    const tScale = THREE.MathUtils.lerp(sScale, cScale, circleWeight);

    if (!initialized.current) {
      g.position.set(tx, ty, tz);
      g.rotation.set(trx, tryY, trz);
      g.scale.setScalar(tScale);
      initialized.current = true;
    } else {
      const dt = Math.min(delta, 0.05);
      const k = motionStore.reducedMotion ? 1 : 1 - Math.exp(-5.5 * dt);
      g.position.x = THREE.MathUtils.lerp(g.position.x, tx, k);
      g.position.y = THREE.MathUtils.lerp(g.position.y, ty, k);
      g.position.z = THREE.MathUtils.lerp(g.position.z, tz, k);
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, trx, k);
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, tryY, k);
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, trz, k);
      g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, tScale, k));
    }
  });

  return (
    <group ref={groupRef}>
      <SculpturalObject
        tech={tech}
        floatAmplitude={0.03}
        floatSpeed={0.95 + index * 0.06}
        floatPhase={index * 0.85}
      />
    </group>
  );
}

function SemicircleRig() {
  const { size } = useThree();
  const isMobile = size.width < 768;

  return (
    <group>
      {TECHNOLOGIES.map((tech, idx) => (
        <ScatteredToCircleSculpture
          key={tech.id}
          tech={tech}
          index={idx}
          isMobile={isMobile}
        />
      ))}
    </group>
  );
}

/**
 * Full-viewport interactive 3D background canvas.
 * Models float freely across the background until entering #sculptures,
 * where they smoothly gather into a 360-degree circle starting from PHP.
 */
export function Semicircle3DBackground() {
  const [webglSupported] = useState(() => isWebGLAvailable());
  const [eventSourceEl, setEventSourceEl] = useState<HTMLElement | undefined>(undefined);
  const [, setTick] = useState(0);

  useEffect(() => {
    motionStore.webglAvailable = webglSupported;
    notifyMotionUI();
    const root = document.getElementById('root');
    if (root) setEventSourceEl(root);
  }, [webglSupported]);

  useEffect(() => {
    return subscribeMotion(() => setTick((n) => (n + 1) % 1000000));
  }, []);

  if (!webglSupported) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.05, 5.6], fov: 36, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        eventSource={eventSourceEl}
        eventPrefix="client"
      >
        <ambientLight intensity={0.28} />
        <directionalLight position={[4, 5, 6]} intensity={1.35} color="#ffffff" />
        <directionalLight position={[-5, -2, 3]} intensity={0.45} color="#d4d4d8" />
        <directionalLight position={[0, 4, -5]} intensity={0.65} color="#f4f4f5" />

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
              color="#e4e4e7"
            />
            <Lightformer
              form="rect"
              intensity={1.1}
              position={[6, -1, 3]}
              scale={[6, 3, 1]}
              color="#f4f4f5"
            />
          </group>
        </Environment>

        <PointerController>
          <Suspense fallback={null}>
            <SemicircleRig />
          </Suspense>
        </PointerController>
      </Canvas>
    </div>
  );
}
