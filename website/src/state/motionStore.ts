export type SceneId = 'A' | 'B' | 'C' | 'D' | 'E';

export interface MotionStore {
  /** Normalized overall scroll progress [0..1] scrubbed by GSAP ScrollTrigger */
  scrollProgress: number;
  /** Current active scene derived from scrollProgress */
  scene: SceneId;
  /** Continuous index [0..7] for Scene C technology showcase */
  techFloatIndex: number;
  /** Discrete active technology index [0..7] */
  activeTechIndex: number;
  /** Normalized pointer coordinates [-1..1] */
  pointerX: number;
  pointerY: number;
  /** Currently hovered technology id in 3D canvas */
  hoveredTechId: string | null;
  /** Whether the 3D canvas is visible in viewport */
  isSceneVisible: boolean;
  /** Whether WebGL initialized successfully */
  webglAvailable: boolean;
  /** User prefers-reduced-motion */
  reducedMotion: boolean;
}

export const motionStore: MotionStore = {
  scrollProgress: 0,
  scene: 'A',
  techFloatIndex: 0,
  activeTechIndex: 0,
  pointerX: 0,
  pointerY: 0,
  hoveredTechId: null,
  isSceneVisible: true,
  webglAvailable: true,
  reducedMotion:
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
};

type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribeMotion(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function notifyMotionUI(): void {
  listeners.forEach((fn) => fn());
}

export function deriveSceneFromProgress(p: number): SceneId {
  if (p < 0.14) return 'A';
  if (p < 0.28) return 'B';
  if (p < 0.66) return 'C';
  if (p < 0.79) return 'D';
  return 'E';
}
