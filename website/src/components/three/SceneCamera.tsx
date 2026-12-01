import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motionStore } from '../../state/motionStore';

const TARGET_POS = new THREE.Vector3();
const TARGET_LOOK = new THREE.Vector3();
const CURRENT_LOOK = new THREE.Vector3(0, 0, 0);

/**
 * Smoothly adjusts camera framing across Scenes A -> E using continuous scrollProgress.
 */
export function SceneCamera() {
  const { camera, size } = useThree();
  const isMobile = size.width < 768;

  useFrame((_, delta) => {
    const p = motionStore.scrollProgress;
    const dt = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-5 * dt);

    // Base Z distance adapts to narrow mobile viewports
    const baseZ = isMobile ? 6.6 : 5.0;

    if (p < 0.14) {
      // Scene A: Introduction (prominent centered framing)
      TARGET_POS.set(0, 0.05, baseZ);
      TARGET_LOOK.set(0, 0, 0);
    } else if (p < 0.28) {
      // Scene B: Object Transformation (angled framing as object shifts right)
      const t = (p - 0.14) / 0.14;
      TARGET_POS.set(
        THREE.MathUtils.lerp(0, isMobile ? 0.15 : 0.45, t),
        THREE.MathUtils.lerp(0.05, 0.25, t),
        THREE.MathUtils.lerp(baseZ, baseZ + 0.35, t)
      );
      TARGET_LOOK.set(THREE.MathUtils.lerp(0, isMobile ? 0 : 0.45, t), 0, 0);
    } else if (p < 0.66) {
      // Scene C: Technology Showcase
      const t = Math.min(1, (p - 0.28) / 0.07);
      TARGET_POS.set(
        THREE.MathUtils.lerp(isMobile ? 0.15 : 0.45, isMobile ? 0 : 0.2, t),
        THREE.MathUtils.lerp(0.25, 0.1, t),
        THREE.MathUtils.lerp(baseZ + 0.35, baseZ + 0.1, t)
      );
      TARGET_LOOK.set(THREE.MathUtils.lerp(isMobile ? 0 : 0.45, isMobile ? 0 : 0.25, t), 0, 0);
    } else if (p < 0.79) {
      // Scene D: Object Composition (wider framing to hold all 8 sculptures)
      const t = Math.min(1, (p - 0.66) / 0.07);
      TARGET_POS.set(
        THREE.MathUtils.lerp(isMobile ? 0 : 0.2, 0, t),
        THREE.MathUtils.lerp(0.1, 0.18, t),
        THREE.MathUtils.lerp(baseZ + 0.1, isMobile ? 8.2 : 6.4, t)
      );
      TARGET_LOOK.set(THREE.MathUtils.lerp(isMobile ? 0 : 0.25, 0, t), 0, 0);
    } else {
      // Career Journey & Scene E: Selected Projects (gentle pullback as focus shifts to editorial cards)
      const t = Math.min(1, (p - 0.79) / 0.12);
      TARGET_POS.set(
        0,
        THREE.MathUtils.lerp(0.18, 0.65, t),
        THREE.MathUtils.lerp(isMobile ? 8.2 : 6.4, isMobile ? 9.4 : 7.8, t)
      );
      TARGET_LOOK.set(0, THREE.MathUtils.lerp(0, -0.25, t), 0);
    }

    // Subtle pointer depth parallax on camera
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
