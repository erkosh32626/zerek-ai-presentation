import type { Variants } from 'framer-motion'
import { CINEMATIC_EASE } from './motion'

export type EffectId =
  | 'zoomThrough'
  | 'liquid'
  | 'parallax'
  | 'cube'
  | 'sweep'
  | 'circle'
  | 'particles'
  | 'cinematic'
  | 'fade'

export type OverlayKind = 'sweep' | 'particles' | 'letterbox' | 'liquid' | 'circle' | null

export interface EffectSpec {
  id: EffectId
  label: string
  /** seconds (700–1100 ms brief) */
  duration: number
  overlay: OverlayKind
}

/** Balanced cinematic ease-in-out so mid-transition effects stay unmistakably visible */
const SYMMETRIC_EASE = [0.65, 0, 0.35, 1] as const

/** One effect per slide pair: 1→2 uses [0], 2→3 uses [1] … 8→9 uses [7] */
export const EFFECTS: EffectSpec[] = [
  { id: 'zoomThrough', label: 'Zoom Through', duration: 0.9, overlay: null },
  { id: 'liquid', label: 'Liquid Morph', duration: 1.0, overlay: 'liquid' },
  { id: 'parallax', label: 'Parallax Slide', duration: 0.85, overlay: null },
  { id: 'cube', label: '3D Cube Rotation', duration: 1.0, overlay: null },
  { id: 'sweep', label: 'Light Sweep Wipe', duration: 0.9, overlay: 'sweep' },
  { id: 'circle', label: 'Circular Reveal', duration: 1.0, overlay: 'circle' },
  { id: 'particles', label: 'Particle Dissolve', duration: 1.0, overlay: 'particles' },
  { id: 'cinematic', label: 'Cinematic Zoom', duration: 1.1, overlay: 'letterbox' },
]

export const FADE_EFFECT: EffectSpec = {
  id: 'fade',
  label: 'Fade',
  duration: 0.25,
  overlay: null,
}

/** Effect used when travelling between two slides (same effect forward & back). */
export function effectForNavigation(
  from: number,
  to: number,
  reduced: boolean,
): { spec: EffectSpec; dir: 1 | -1 } {
  const dir: 1 | -1 = to >= from ? 1 : -1
  if (reduced) return { spec: FADE_EFFECT, dir }
  const pairIndex = (dir > 0 ? to - 1 : from - 1) % EFFECTS.length
  return { spec: EFFECTS[Math.max(0, pairIndex)], dir }
}

export interface TransitionCustom {
  effect: EffectId
  dir: 1 | -1
  duration: number
}

/* ───────────── 24-point polygon helpers (consistent vertex count for smooth morphing) ───────────── */

const N = 24
type Pt = [number, number]

const ANGLES = Array.from({ length: N }, (_, i) => (i / N) * Math.PI * 2)

/** Fully-open shape: rectangle boundary (−10%…110%) sampled along 24 rays from the centre. */
const FULL_PTS: Pt[] = ANGLES.map((a) => {
  const c = Math.cos(a)
  const s = Math.sin(a)
  const r = 60 / Math.max(Math.abs(c), Math.abs(s))
  return [50 + r * c, 50 + r * s]
})

const toPolygon = (pts: Pt[]) =>
  `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(', ')})`

export const CLIP_FULL = toPolygon(FULL_PTS)

function blobClip(r: number, cx: number, cy: number, wobble: number, phase: number) {
  return toPolygon(
    ANGLES.map((a) => {
      const rr = r * (1 + wobble * Math.sin(3 * a + phase) + wobble * 0.65 * Math.sin(5 * a - phase))
      return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)] as Pt
    }),
  )
}

/** Slanted wipe edge: every ring point is pulled onto a diagonal line at the chosen side. */
function wipeClip(fromRight: boolean) {
  return toPolygon(
    FULL_PTS.map(([, y]) => {
      const edge = fromRight ? 128 : -28
      const slant = (y - 50) * 0.28 * (fromRight ? -1 : 1)
      return [edge + slant, y] as Pt
    }),
  )
}

/* ───────────── state builder ───────────── */

interface MotionState {
  originZ?: number
  x?: number | string
  y?: number | string
  scale?: number
  opacity?: number
  rotateY?: number
  filter?: string
  clipPath?: string
  zIndex?: number
}

const BASE: Required<MotionState> = {
  originZ: 0,
  x: '0%',
  y: 0,
  scale: 1,
  opacity: 1,
  rotateY: 0,
  filter: 'blur(0px)',
  clipPath: CLIP_FULL,
  zIndex: 1,
}

function withTransition(
  state: MotionState,
  c: TransitionCustom,
  extra: Record<string, unknown> = {},
  delay = 0,
  ease: readonly [number, number, number, number] = CINEMATIC_EASE,
) {
  return {
    ...BASE,
    ...state,
    pointerEvents: 'auto',
    transition: {
      duration: c.duration,
      ease,
      delay,
      zIndex: { duration: 0, delay: 0 },
      originZ: { duration: 0, delay: 0 },
      pointerEvents: { duration: 0 },
      ...extra,
    },
  }
}

function exitState(
  state: MotionState,
  c: TransitionCustom,
  extra: Record<string, unknown> = {},
  ease: readonly [number, number, number, number] = CINEMATIC_EASE,
) {
  const base = withTransition(state, c, extra, 0, ease)
  return { ...base, pointerEvents: 'none' }
}

function buildStates(c: TransitionCustom) {
  const { dir } = c
  const cubeDepth =
    c.effect === 'cube' && typeof window !== 'undefined' ? -window.innerWidth / 2 : 0
  let enter: MotionState = {}
  let exit: MotionState = {}
  let centerClip: string = CLIP_FULL
  let enterDelay = 0
  let exitExtra: Record<string, unknown> = {}
  const centerExtra: Record<string, unknown> = {}
  let ease: readonly [number, number, number, number] = CINEMATIC_EASE

  switch (c.effect) {
    case 'zoomThrough':
      ease = SYMMETRIC_EASE
      enter = { scale: dir > 0 ? 0.52 : 1.85, opacity: 0, filter: 'blur(14px)', zIndex: 1 }
      exit = { scale: dir > 0 ? 1.85 : 0.52, opacity: 0, filter: 'blur(14px)', zIndex: 2 }
      exitExtra = { opacity: { duration: c.duration * 0.78, ease: 'easeIn' } }
      enterDelay = c.duration * 0.1
      break
    case 'liquid': {
      ease = SYMMETRIC_EASE
      const ox = dir > 0 ? 92 : 8
      const startBlob = blobClip(3, ox, 58, 0.38, 0)
      const endBlob = blobClip(3, ox, 58, 0.38, 2.4)
      if (dir > 0) {
        enter = { clipPath: startBlob, zIndex: 2, scale: 1.05 }
        exit = { scale: 0.92, opacity: 0.2, filter: 'blur(7px)', zIndex: 1 }
      } else {
        enter = { scale: 0.92, opacity: 0.2, filter: 'blur(7px)', zIndex: 1 }
        exit = { clipPath: endBlob, zIndex: 2, scale: 1.05 }
      }
      break
    }
    case 'parallax':
      ease = SYMMETRIC_EASE
      enter = { x: `${dir * 100}%`, scale: 1.03, opacity: 1, zIndex: 2 }
      exit = { x: `${-dir * 42}%`, scale: 0.88, opacity: 0, filter: 'blur(4px)', zIndex: 1 }
      exitExtra = { opacity: { duration: c.duration, ease: 'easeIn' } }
      break
    case 'cube':
      ease = SYMMETRIC_EASE
      enter = { rotateY: dir * 90, opacity: 0.2, originZ: cubeDepth }
      exit = { rotateY: -dir * 90, opacity: 0.2, originZ: cubeDepth }
      break
    case 'sweep':
      ease = SYMMETRIC_EASE
      if (dir > 0) {
        enter = { clipPath: wipeClip(false), zIndex: 2 }
        exit = { opacity: 0.55, zIndex: 1, filter: 'blur(3px)' }
      } else {
        enter = { opacity: 0.55, zIndex: 1, filter: 'blur(3px)' }
        exit = { clipPath: wipeClip(false), zIndex: 2 }
      }
      break
    case 'circle':
      ease = SYMMETRIC_EASE
      centerClip = 'circle(115% at 50% 50%)'
      if (dir > 0) {
        enter = { clipPath: 'circle(0% at 50% 50%)', zIndex: 2, scale: 1.03 }
        exit = { clipPath: 'circle(115% at 50% 50%)', scale: 0.92, opacity: 0.3, zIndex: 1 }
      } else {
        enter = { clipPath: 'circle(115% at 50% 50%)', scale: 0.92, opacity: 0.3, zIndex: 1 }
        exit = { clipPath: 'circle(0% at 50% 50%)', zIndex: 2, scale: 1.03 }
      }
      break
    case 'particles':
      ease = SYMMETRIC_EASE
      enter = { opacity: 0, filter: 'blur(16px)', scale: dir > 0 ? 0.96 : 1.04, zIndex: 1 }
      exit = { opacity: 0, filter: 'blur(20px)', scale: dir > 0 ? 1.06 : 0.94, zIndex: 2 }
      enterDelay = c.duration * 0.26
      exitExtra = { opacity: { duration: c.duration * 0.72, ease: 'easeIn' } }
      break
    case 'cinematic':
      ease = SYMMETRIC_EASE
      enter = { scale: dir > 0 ? 1.24 : 0.82, opacity: 0, filter: 'blur(18px)', zIndex: 1 }
      exit = { scale: dir > 0 ? 0.84 : 1.22, opacity: 0, filter: 'blur(12px)', zIndex: 2 }
      enterDelay = c.duration * 0.16
      exitExtra = { opacity: { duration: c.duration * 0.72, ease: 'easeIn' } }
      break
    case 'fade':
    default:
      enter = { opacity: 0 }
      exit = { opacity: 0 }
      break
  }

  const centerState = withTransition(
    {
      originZ: cubeDepth,
      clipPath: centerClip,
      zIndex:
        c.effect === 'liquid' || c.effect === 'sweep' || c.effect === 'circle'
          ? dir > 0
            ? 2
            : 1
          : 1,
    },
    c,
    centerExtra,
    enterDelay,
    ease,
  )

  return {
    enter: { ...BASE, ...enter },
    center: centerState,
    exit: exitState(exit, c, exitExtra, ease),
  }
}

export const slideVariants: Variants = {
  enter: (c: TransitionCustom) => buildStates(c).enter,
  center: (c: TransitionCustom) => buildStates(c).center,
  exit: (c: TransitionCustom) => buildStates(c).exit,
}
