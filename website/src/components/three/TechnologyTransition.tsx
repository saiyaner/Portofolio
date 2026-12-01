import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { TECHNOLOGIES, TechnologyItem } from '../../data/technologies';
import { motionStore, subscribeMotion } from '../../state/motionStore';
import { SculpturalObject } from './SculpturalObject';

interface TransformState {
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number;
  opacity: number;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - THREE.MathUtils.clamp(t, 0, 1), 3);
}

function easeInOutCubic(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function computeSceneCState(
  tech: TechnologyItem,
  idx: number,
  isMobile: boolean
): TransformState {
  const showcaseX = isMobile ? 0 : 0.85;
  const floatIdx = motionStore.techFloatIndex;
  const dist = idx - floatIdx;
  const absDist = Math.abs(dist);

  if (absDist > 1.15) {
    return {
      pos: [tech.entryOffset[0] * 0.85, tech.entryOffset[1] * 0.85, tech.entryOffset[2] - 1.2],
      rot: [0, 0, 0],
      scale: 0.01,
      opacity: 0,
    };
  }

  const focus = 1 - easeInOutCubic(Math.min(1, absDist));
  const dir = dist >= 0 ? 1 : -1;
  const [ex, ey, ez] = tech.entryOffset;

  return {
    pos: [
      THREE.MathUtils.lerp(ex * dir * 0.75, showcaseX, focus),
      THREE.MathUtils.lerp(ey * 0.65, 0, focus),
      THREE.MathUtils.lerp(ez - 0.6, 0.15, focus),
    ],
    rot: [THREE.MathUtils.lerp(dir * 0.95, 0.16, focus), THREE.MathUtils.lerp(dir * 0.18, -0.04, focus), 0],
    scale: THREE.MathUtils.lerp(0.55, isMobile ? 0.95 : 1.12, focus),
    opacity: focus,
  };
}

function computeSceneDState(
  tech: TechnologyItem,
  isMobile: boolean
): TransformState {
  const [cx, cy, cz, cRotY] = tech.compositionSlot;
  const mobileSpread = isMobile ? 0.68 : 1.0;
  return {
    pos: [cx * mobileSpread, cy * mobileSpread, cz],
    rot: [0, cRotY, 0],
    scale: isMobile ? 0.48 : 0.62,
    opacity: 1,
  };
}

function computeTransformForTech(
  tech: TechnologyItem,
  idx: number,
  isMobile: boolean
): TransformState {
  const scene = motionStore.scene;

  // Scene A: Introduction (hero sculpture idx === 0)
  if (scene === 'A') {
    if (idx !== 0) {
      return { pos: tech.entryOffset, rot: [0, 0.5, 0], scale: 0.001, opacity: 0 };
    }
    const t = easeOutCubic(Math.min(1, motionStore.introProgress * 1.4 + 0.35));
    return {
      pos: [0, THREE.MathUtils.lerp(-0.2, 0.0, t), THREE.MathUtils.lerp(-0.6, 0.0, t)],
      rot: [THREE.MathUtils.lerp(0.16, 0.04, t), THREE.MathUtils.lerp(-0.45, 0.12, t), 0],
      scale: THREE.MathUtils.lerp(0.88, 1.12, t),
      opacity: 1,
    };
  }

  // Scene B: Object Transformation
  if (scene === 'B') {
    if (idx !== 0) {
      return { pos: tech.entryOffset, rot: [0, 0.5, 0], scale: 0.001, opacity: 0 };
    }
    const t = easeInOutCubic(motionStore.transformProgress);
    return {
      pos: [
        THREE.MathUtils.lerp(0, isMobile ? 0 : 1.15, t),
        THREE.MathUtils.lerp(0, 0.08, t),
        THREE.MathUtils.lerp(0, -0.25, t),
      ],
      rot: [THREE.MathUtils.lerp(0.04, -0.06, t), THREE.MathUtils.lerp(0.12, 0.85, t), 0],
      scale: THREE.MathUtils.lerp(1.12, isMobile ? 0.88 : 0.96, t),
      opacity: 1,
    };
  }

  // Scene C & Scene D: Seamless continuous blend between Showcase and 8-Sculpture Constellation
  if (scene === 'C' || scene === 'D') {
    const blend = easeInOutCubic(motionStore.compositionBlend);
    const cState = computeSceneCState(tech, idx, isMobile);
    if (blend <= 0.001) return cState;
    const dState = computeSceneDState(tech, isMobile);
    if (blend >= 0.999) return dState;

    return {
      pos: [
        THREE.MathUtils.lerp(cState.pos[0], dState.pos[0], blend),
        THREE.MathUtils.lerp(cState.pos[1], dState.pos[1], blend),
        THREE.MathUtils.lerp(cState.pos[2], dState.pos[2], blend),
      ],
      rot: [
        THREE.MathUtils.lerp(cState.rot[0], dState.rot[0], blend),
        THREE.MathUtils.lerp(cState.rot[1], dState.rot[1], blend),
        THREE.MathUtils.lerp(cState.rot[2], dState.rot[2], blend),
      ],
      scale: THREE.MathUtils.lerp(cState.scale, dState.scale, blend),
      opacity: THREE.MathUtils.lerp(cState.opacity, dState.opacity, blend),
    };
  }

  // Scene E: Career Journey & Selected Projects (softly drift back)
  const [cx, cy, cz, cRotY] = tech.compositionSlot;
  const mobileSpread = isMobile ? 0.68 : 1.0;
  const t = easeInOutCubic(motionStore.outroProgress);
  return {
    pos: [
      cx * mobileSpread * THREE.MathUtils.lerp(1, 1.15, t),
      cy * mobileSpread + THREE.MathUtils.lerp(0, 1.35, t),
      cz - THREE.MathUtils.lerp(0, 2.5, t),
    ],
    rot: [THREE.MathUtils.lerp(0, -0.18, t), cRotY + t * 0.32, 0],
    scale: (isMobile ? 0.48 : 0.62) * THREE.MathUtils.lerp(1, 0.72, t),
    opacity: THREE.MathUtils.lerp(1, 0.22, t),
  };
}

function ChoreographedSculpture({
  tech,
  index,
  isMobile,
}: {
  tech: TechnologyItem;
  index: number;
  isMobile: boolean;
}) {
  const innerRef = useRef<THREE.Group>(null);
  const initializedRef = useRef(false);

  useFrame((_, delta) => {
    const state = computeTransformForTech(tech, index, isMobile);
    const g = innerRef.current;
    if (!g) return;

    if (!initializedRef.current) {
      g.position.set(state.pos[0], state.pos[1], state.pos[2]);
      g.rotation.set(state.rot[0], state.rot[1], state.rot[2]);
      g.scale.setScalar(state.scale);
      initializedRef.current = true;
    } else {
      const dt = Math.min(delta, 0.05);
      const k = motionStore.reducedMotion ? 1 : 1 - Math.exp(-8.5 * dt);
      g.position.x = THREE.MathUtils.lerp(g.position.x, state.pos[0], k);
      g.position.y = THREE.MathUtils.lerp(g.position.y, state.pos[1], k);
      g.position.z = THREE.MathUtils.lerp(g.position.z, state.pos[2], k);
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.rot[0], k);
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.rot[1], k);
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, state.rot[2], k);
      const nextScale = THREE.MathUtils.lerp(g.scale.x, state.scale, k);
      g.scale.setScalar(nextScale);
    }

    g.visible = g.scale.x > 0.025 && state.opacity > 0.02;
  });

  return (
    <group ref={innerRef}>
      <SculpturalObject
        tech={tech}
        floatAmplitude={0.055}
        floatSpeed={1.15 + index * 0.08}
        floatPhase={index * 0.9}
      />
    </group>
  );
}

/**
 * Orchestrates lazy mounting & continuous scroll-scrubbed transitions
 * between the 8 independent technology GLB sculptures.
 */
export function TechnologyTransition() {
  const { size } = useThree();
  const isMobile = size.width < 768;
  const [, setTick] = useState(0);

  useEffect(() => {
    return subscribeMotion(() => {
      setTick((t) => (t + 1) % 1000000);
    });
  }, []);

  const scene = motionStore.scene;
  const activeIdx = motionStore.activeTechIndex;
  const inCompBlend = motionStore.compositionBlend > 0.001;

  // Mount all 8 sculptures smoothly as soon as the C->D blend zone begins
  const shouldMount = (idx: number): boolean => {
    if (scene === 'A') return idx === 0;
    if (scene === 'B') return idx <= 1;
    if (scene === 'C' && !inCompBlend) return Math.abs(idx - activeIdx) <= 2;
    return true;
  };

  return (
    <group>
      {TECHNOLOGIES.map((tech, idx) =>
        shouldMount(idx) ? (
          <ChoreographedSculpture
            key={tech.id}
            tech={tech}
            index={idx}
            isMobile={isMobile}
          />
        ) : null
      )}
    </group>
  );
}
