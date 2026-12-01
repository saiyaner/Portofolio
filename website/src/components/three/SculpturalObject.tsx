import { useEffect, useMemo, useRef } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { TechnologyItem } from '../../data/technologies';
import { motionStore, notifyMotionUI } from '../../state/motionStore';

interface SculpturalObjectProps {
  tech: TechnologyItem;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  floatAmplitude?: number;
  floatSpeed?: number;
  floatPhase?: number;
  opacity?: number;
  interactive?: boolean;
}

/**
 * Reusable GLB sculpture component that loads an independent technology GLB asset
 * and applies hover scale, subtle floating motion, and pointer interaction.
 */
export function SculpturalObject({
  tech,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  floatAmplitude = 0.07,
  floatSpeed = 1.2,
  floatPhase = 0,
  opacity = 1,
  interactive = true,
}: SculpturalObjectProps) {
  const { scene } = useGLTF(tech.glbPath);
  const groupRef = useRef<THREE.Group>(null);
  const hoverScaleRef = useRef(1);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone());
        } else if (mesh.material) {
          mesh.material = mesh.material.clone();
        }
      }
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((mat) => {
          if (mat instanceof THREE.MeshStandardMaterial) {
            mat.transparent = opacity < 0.999;
            mat.opacity = opacity;
            mat.needsUpdate = true;
          }
        });
      }
    });
  }, [clonedScene, opacity]);

  useEffect(() => {
    return () => {
      clonedScene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => m?.dispose());
        }
      });
    };
  }, [clonedScene]);

  useFrame((state, delta) => {
    const grp = groupRef.current;
    if (!grp) return;

    const dt = Math.min(delta, 0.05);
    const isHovered = interactive && motionStore.hoveredTechId === tech.id;
    const targetHoverScale = isHovered ? 1.09 : 1.0;

    hoverScaleRef.current = THREE.MathUtils.lerp(
      hoverScaleRef.current,
      targetHoverScale,
      1 - Math.exp(-8 * dt)
    );

    const t = state.clock.getElapsedTime();
    const floatY = motionStore.reducedMotion
      ? 0
      : Math.sin(t * floatSpeed + floatPhase) * floatAmplitude;
    const floatRotZ = motionStore.reducedMotion
      ? 0
      : Math.cos(t * floatSpeed * 0.7 + floatPhase) * 0.025;

    grp.position.set(position[0], position[1] + floatY, position[2]);
    grp.rotation.set(rotation[0], rotation[1], rotation[2] + floatRotZ);
    grp.scale.setScalar(scale * hoverScaleRef.current);
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    e.stopPropagation();
    motionStore.hoveredTechId = tech.id;
    document.body.style.cursor = 'pointer';
    notifyMotionUI();
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    e.stopPropagation();
    if (motionStore.hoveredTechId === tech.id) {
      motionStore.hoveredTechId = null;
      document.body.style.cursor = 'auto';
      notifyMotionUI();
    }
  };

  return (
    <group
      ref={groupRef}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      <primitive object={clonedScene} />
    </group>
  );
}
