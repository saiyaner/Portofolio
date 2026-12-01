import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motionStore } from '../../state/motionStore';

const TARGET_POS = new THREE.Vector3();
const TARGET_LOOK = new THREE.Vector3();
const CURRENT_LOOK = new THREE.Vector3(0, 0, 0);

/**
 * Smoothly adjusts camera framing across Scenes A -> E synced to the active section.
 */
export function SceneCamera() {
  const { camera, size } = useThree();
  const isMobile = size.width < 768;

  useFrame((_, delta) => {
    const scene = motionStore.scene;
    const dt = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-5 * dt);
    const baseZ = isMobile ? 6.6 : 5.0;

    if (scene === 'A') {
      // Scene A: Introduction (prominent centered framing)
      TARGET_POS.set(0, 0.05, baseZ);
      TARGET_LOOK.set(0, 0, 0);
    } else if (scene === 'B') {
      // Scene B: Object Transformation
      const t = motionStore.transformProgress;
      TARGET_POS.set(
        THREE.MathUtils.lerp(0, isMobile ? 0.15 : 0.45, t),
        THREE.MathUtils.lerp(0.05, 0.25, t),
        THREE.MathUtils.lerp(baseZ, baseZ + 0.35, t)
      );
      TARGET_LOOK.set(THREE.MathUtils.lerp(0, isMobile ? 0 : 0.45, t), 0, 0);
    } else if (scene === 'C') {
      // Scene C: Technology Showcase
      TARGET_POS.set(isMobile ? 0 : 0.2, 0.1, baseZ + 0.1);
      TARGET_LOOK.set(isMobile ? 0 : 0.25, 0, 0);
    } else if (scene === 'D') {
      // Scene D: Object Composition (wider framing to hold all 8 sculptures)
      TARGET_POS.set(0, 0.18, isMobile ? 8.2 : 6.4);
      TARGET_LOOK.set(0, 0, 0);
    } else {
      // Scene E: Career & Selected Projects (gentle pullback)
      const t = motionStore.outroProgress;
      TARGET_POS.set(
        0,
        THREE.MathUtils.lerp(0.18, 0.65, t),
        THREE.MathUtils.lerp(isMobile ? 8.2 : 6.4, isMobile ? 9.4 : 7.8, t)
      );
      TARGET_LOOK.set(0, THREE.MathUtils.lerp(0, -0.25, t), 0);
    }

    const px = motionStore.reducedMotion ? 0 : motionStore.pointerX * 0.12;
    const py = motionStore.reducedMotion ? 0 : motionStore.pointerY * 0.08;
    TARGET_POS.x += px;
    TARGET_POS.y += py;

    camera.position.lerp(TARGET_POS, lerpFactor);
    CURRENT_LOOK.lerp(TARGET_LOOK, lerpFactor);
    camera.lookAt(CURRENT_LOOK);
  });

  return null;
}
