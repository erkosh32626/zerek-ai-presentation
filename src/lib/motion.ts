import type { Transition, Variants } from 'framer-motion'

export const SLIDE_SPRING: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
}

/** Soft cinematic ease used for page transitions & reveals */
export const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const

/** Card entrance stagger: 140ms between cards (within the 100–180ms brief) */
export const CARD_STAGGER = 0.14

export const STAGGER_CONTAINER: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: CARD_STAGGER,
      delayChildren: 0.3,
    },
  },
}

/** Default entrance = Staggered Fade Up + Scale In + Blur Reveal + light 3D flip, spring-driven */
export const STAGGER_ITEM: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.95,
    rotateX: 10,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: SLIDE_SPRING,
    transitionEnd: { filter: 'none' },
  },
}

const visibleBase = {
  opacity: 1,
  y: 0,
  x: 0,
  scale: 1,
  rotateX: 0,
  rotateY: 0,
  filter: 'blur(0px)',
  transitionEnd: { filter: 'none' },
}

/** Five distinct card entrances (picked per card so a grid never looks uniform) */
export const CARD_ENTRANCES: Variants[] = [
  // 0 — Staggered Fade Up
  {
    hidden: { opacity: 0, y: 34 },
    visible: { ...visibleBase, transition: SLIDE_SPRING },
  },
  // 1 — Scale In
  {
    hidden: { opacity: 0, scale: 0.84 },
    visible: {
      ...visibleBase,
      transition: { type: 'spring', stiffness: 300, damping: 24 },
    },
  },
  // 2 — Blur Reveal
  {
    hidden: { opacity: 0, y: 12, filter: 'blur(14px)' },
    visible: { ...visibleBase, transition: { duration: 0.7, ease: CINEMATIC_EASE } },
  },
  // 3 — 3D Flip In
  {
    hidden: { opacity: 0, rotateX: -70, y: 24, scale: 0.94 },
    visible: {
      ...visibleBase,
      transition: { type: 'spring', stiffness: 170, damping: 20 },
    },
  },
  // 4 — Spring pop from the side
  {
    hidden: { opacity: 0, x: -34, rotateY: 14, scale: 0.92 },
    visible: {
      ...visibleBase,
      transition: { type: 'spring', stiffness: 220, damping: 17 },
    },
  },
]

export function pickCardEntrance(key: string): Variants {
  let hash = 0
  for (let i = 0; i < key.length; i += 1) hash = (hash * 31 + key.charCodeAt(i)) >>> 0
  return CARD_ENTRANCES[hash % CARD_ENTRANCES.length]
}
