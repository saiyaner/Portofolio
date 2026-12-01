import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionStore } from '../../state/motionStore';

interface PointerControllerProps {
  children: React.ReactNode;
}

/**
 * Tracks mouse and touch movement in normalized coordinates [-1, 1] without
 * triggering React re-renders, applying restrained lerped rotation and depth parallax.
 */
export function PointerController({ children }: PointerControllerProps) {
  const rigRef = useRef<THREE.Group>(null);
  const hoverLightRef = useRef<THREE.PointLight>(null);

  useEffect(() => {
    const updatePointer = (clientX: number, clientY: number) => {
      const nx = (clientX / window.innerWidth) * 2 - 1;
      const ny = -(clientY / window.innerHeight) * 2 + 1;
      motionStore.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      motionStore.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onPointerLeave = () => {
      motionStore.pointerX = 0;
      motionStore.pointerY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  useFrame((_, delta) => {
    const rig = rigRef.current;
    if (!rig) return;

    const dt = Math.min(delta, 0.05);
    const factor = motionStore.reducedMotion ? 0.0 : 1 - Math.exp(-5.5 * dt);

    // Restrained pointer influence: horizontal -> Y rotation, vertical -> X rotation
    const targetRotY = motionStore.pointerX * 0.22;
    const targetRotX = -motionStore.pointerY * 0.14;
    const targetPosX = motionStore.pointerX * 0.16;
    const targetPosY = motionStore.pointerY * 0.1;
    const targetPosZ = motionStore.hoveredTechId ? 0.14 : 0;

    rig.rotation.y = THREE.MathUtils.lerp(rig.rotation.y, targetRotY, factor);
    rig.rotation.x = THREE.MathUtils.lerp(rig.rotation.x, targetRotX, factor);
    rig.position.x = THREE.MathUtils.lerp(rig.position.x, targetPosX, factor);
    rig.position.y = THREE.MathUtils.lerp(rig.position.y, targetPosY, factor);
    rig.position.z = THREE.MathUtils.lerp(rig.position.z, targetPosZ, factor);

    // Subtle lighting emphasis on hover
    if (hoverLightRef.current) {
      const targetIntensity = motionStore.hoveredTechId ? 1.8 : 0.0;
      hoverLightRef.current.intensity = THREE.MathUtils.lerp(
        hoverLightRef.current.intensity,
        targetIntensity,
        1 - Math.exp(-7 * dt)
      );
      hoverLightRef.current.position.x = THREE.MathUtils.lerp(
        hoverLightRef.current.position.x,
        motionStore.pointerX * 2.2,
        1 - Math.exp(-6 * dt)
      );
      hoverLightRef.current.position.y = THREE.MathUtils.lerp(
        hoverLightRef.current.position.y,
        motionStore.pointerY * 1.6,
        1 - Math.exp(-6 * dt)
      );
    }
  });

  return (
    <group ref={rigRef}>
      <pointLight
        ref={hoverLightRef}
        position={[0, 0, 2.6]}
        intensity={0}
        distance={7}
        decay={2}
        color="#ffffff"
      />
      {children}
    </group>
  );
}
