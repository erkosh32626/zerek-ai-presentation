import { memo, useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'

type CascadePath =
  | 'clay-cascade-a'
  | 'clay-cascade-b'
  | 'clay-cascade-c'
  | 'clay-cascade-d'

interface WaterfallGlyphSpec {
  id: string
  glyph: string
  left: string
  textClass: string
  opacity: number
  depth: number
  blur?: string
  /** Continuous top-to-bottom waterfall track with scattered lateral drift */
  cascadePath: CascadePath
  fallDuration: number
  /** Negative delay evenly spreads symbols vertically at t = 0 */
  fallDelay: number
  /** Independent dynamic color cycle (1..8, 6s–12s) */
  colorCycle: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
  colorDuration: number
  colorDelay: number
  desktopOnly?: boolean
}

/**
 * 28 standalone 3D Satin Claymorphism mathematical symbols & digits
 * (+, −, ×, ÷, =, %, √, π, ∑, ∞, Δ, ≠, ≤, ≥, x², 0–9)
 * streaming continuously across the viewport like a gentle 3D waterfall.
 * Zero enclosing circles or tiles — pure volumetric glyphs with independent
 * color cycling and synchronized glow.
 */
const WATERFALL_GLYPHS: WaterfallGlyphSpec[] = [
  // Left cascade lane (foreground & mid-ground)
  {
    id: 'plus-1',
    glyph: '+',
    left: '4%',
    textClass: 'text-[46px] md:text-[64px]',
    opacity: 0.62,
    depth: 1.8,
    cascadePath: 'clay-cascade-a',
    fallDuration: 15.5,
    fallDelay: -1.8,
    colorCycle: 1,
    colorDuration: 7.4,
    colorDelay: -1.3,
  },
  {
    id: 'x2-2',
    glyph: 'x²',
    left: '9%',
    textClass: 'text-[38px] md:text-[54px]',
    opacity: 0.56,
    depth: 1.5,
    cascadePath: 'clay-cascade-c',
    fallDuration: 17.8,
    fallDelay: -6.2,
    colorCycle: 3,
    colorDuration: 8.6,
    colorDelay: -2.7,
  },
  {
    id: 'num1-3',
    glyph: '1',
    left: '2.5%',
    textClass: 'text-[44px] md:text-[60px]',
    opacity: 0.54,
    depth: 1.4,
    cascadePath: 'clay-cascade-b',
    fallDuration: 19.2,
    fallDelay: -11.4,
    colorCycle: 5,
    colorDuration: 7.8,
    colorDelay: -5.1,
  },
  {
    id: 'num2-4',
    glyph: '2',
    left: '13%',
    textClass: 'text-[42px] md:text-[58px]',
    opacity: 0.58,
    depth: 1.65,
    cascadePath: 'clay-cascade-d',
    fallDuration: 16.4,
    fallDelay: -13.1,
    colorCycle: 8,
    colorDuration: 9.8,
    colorDelay: -2.2,
  },
  {
    id: 'sqrt-5',
    glyph: '√',
    left: '18%',
    textClass: 'text-[36px] md:text-[50px]',
    opacity: 0.44,
    depth: 1.1,
    blur: 'blur-[0.4px]',
    cascadePath: 'clay-cascade-a',
    fallDuration: 20.5,
    fallDelay: -4.4,
    colorCycle: 4,
    colorDuration: 8.9,
    colorDelay: -1.8,
  },
  {
    id: 'num7-6',
    glyph: '7',
    left: '22%',
    textClass: 'text-[34px] md:text-[46px]',
    opacity: 0.38,
    depth: 0.95,
    blur: 'blur-[0.6px]',
    cascadePath: 'clay-cascade-b',
    fallDuration: 22.0,
    fallDelay: -16.2,
    colorCycle: 7,
    colorDuration: 10.2,
    colorDelay: -2.9,
    desktopOnly: true,
  },
  {
    id: 'gte-7',
    glyph: '≥',
    left: '26%',
    textClass: 'text-[32px] md:text-[44px]',
    opacity: 0.34,
    depth: 0.85,
    blur: 'blur-[0.8px]',
    cascadePath: 'clay-cascade-c',
    fallDuration: 23.4,
    fallDelay: -9.8,
    colorCycle: 2,
    colorDuration: 9.6,
    colorDelay: -3.2,
    desktopOnly: true,
  },

  // Center-left ambient stream (softly blurred depth behind cards)
  {
    id: 'inf-8',
    glyph: '∞',
    left: '31%',
    textClass: 'text-[40px] md:text-[56px]',
    opacity: 0.46,
    depth: 1.2,
    blur: 'blur-[0.4px]',
    cascadePath: 'clay-cascade-d',
    fallDuration: 18.6,
    fallDelay: -14.7,
    colorCycle: 2,
    colorDuration: 10.9,
    colorDelay: -7.6,
  },
  {
    id: 'num8-9',
    glyph: '8',
    left: '35%',
    textClass: 'text-[32px] md:text-[42px]',
    opacity: 0.28,
    depth: 0.65,
    blur: 'blur-[1.2px]',
    cascadePath: 'clay-cascade-a',
    fallDuration: 24.6,
    fallDelay: -3.1,
    colorCycle: 4,
    colorDuration: 9.4,
    colorDelay: -6.5,
    desktopOnly: true,
  },
  {
    id: 'minus-10',
    glyph: '−',
    left: '39%',
    textClass: 'text-[40px] md:text-[54px]',
    opacity: 0.36,
    depth: 0.9,
    blur: 'blur-[0.7px]',
    cascadePath: 'clay-cascade-b',
    fallDuration: 21.2,
    fallDelay: -18.0,
    colorCycle: 1,
    colorDuration: 11.4,
    colorDelay: -8.3,
  },
  {
    id: 'neq-11',
    glyph: '≠',
    left: '43%',
    textClass: 'text-[32px] md:text-[44px]',
    opacity: 0.28,
    depth: 0.6,
    blur: 'blur-[1.2px]',
    cascadePath: 'clay-cascade-c',
    fallDuration: 25.0,
    fallDelay: -7.5,
    colorCycle: 6,
    colorDuration: 10.6,
    colorDelay: -4.4,
    desktopOnly: true,
  },
  {
    id: 'num0-12',
    glyph: '0',
    left: '48%',
    textClass: 'text-[34px] md:text-[44px]',
    opacity: 0.26,
    depth: 0.55,
    blur: 'blur-[1.3px]',
    cascadePath: 'clay-cascade-d',
    fallDuration: 26.2,
    fallDelay: -12.4,
    colorCycle: 7,
    colorDuration: 11.7,
    colorDelay: -9.2,
    desktopOnly: true,
  },

  // Center-right ambient stream
  {
    id: 'num9-13',
    glyph: '9',
    left: '53%',
    textClass: 'text-[36px] md:text-[48px]',
    opacity: 0.34,
    depth: 0.85,
    blur: 'blur-[0.7px]',
    cascadePath: 'clay-cascade-a',
    fallDuration: 21.8,
    fallDelay: -19.5,
    colorCycle: 4,
    colorDuration: 6.9,
    colorDelay: -3.7,
    desktopOnly: true,
  },
  {
    id: 'num5-14',
    glyph: '5',
    left: '57%',
    textClass: 'text-[32px] md:text-[44px]',
    opacity: 0.25,
    depth: 0.55,
    blur: 'blur-[1.4px]',
    cascadePath: 'clay-cascade-b',
    fallDuration: 25.4,
    fallDelay: -5.3,
    colorCycle: 5,
    colorDuration: 8.5,
    colorDelay: -1.9,
    desktopOnly: true,
  },
  {
    id: 'lte-15',
    glyph: '≤',
    left: '62%',
    textClass: 'text-[34px] md:text-[44px]',
    opacity: 0.28,
    depth: 0.65,
    blur: 'blur-[1.1px]',
    cascadePath: 'clay-cascade-c',
    fallDuration: 24.0,
    fallDelay: -15.6,
    colorCycle: 8,
    colorDuration: 9.1,
    colorDelay: -7.1,
    desktopOnly: true,
  },
  {
    id: 'delta-16',
    glyph: 'Δ',
    left: '67%',
    textClass: 'text-[38px] md:text-[52px]',
    opacity: 0.42,
    depth: 1.05,
    blur: 'blur-[0.5px]',
    cascadePath: 'clay-cascade-d',
    fallDuration: 19.6,
    fallDelay: -2.9,
    colorCycle: 3,
    colorDuration: 8.4,
    colorDelay: -1.1,
  },
  {
    id: 'div-17',
    glyph: '÷',
    left: '72%',
    textClass: 'text-[40px] md:text-[56px]',
    opacity: 0.46,
    depth: 1.15,
    blur: 'blur-[0.4px]',
    cascadePath: 'clay-cascade-a',
    fallDuration: 18.2,
    fallDelay: -10.8,
    colorCycle: 3,
    colorDuration: 7.2,
    colorDelay: -5.4,
  },
  {
    id: 'num6-18',
    glyph: '6',
    left: '76%',
    textClass: 'text-[34px] md:text-[46px]',
    opacity: 0.34,
    depth: 0.85,
    blur: 'blur-[0.9px]',
    cascadePath: 'clay-cascade-b',
    fallDuration: 22.8,
    fallDelay: -17.4,
    colorCycle: 8,
    colorDuration: 7.6,
    colorDelay: -5.8,
    desktopOnly: true,
  },

  // Right cascade lane (foreground & mid-ground)
  {
    id: 'num4-19',
    glyph: '4',
    left: '81%',
    textClass: 'text-[38px] md:text-[52px]',
    opacity: 0.48,
    depth: 1.25,
    blur: 'blur-[0.4px]',
    cascadePath: 'clay-cascade-c',
    fallDuration: 17.4,
    fallDelay: -4.1,
    colorCycle: 6,
    colorDuration: 6.5,
    colorDelay: -4.3,
  },
  {
    id: 'num3-20',
    glyph: '3',
    left: '85%',
    textClass: 'text-[44px] md:text-[62px]',
    opacity: 0.58,
    depth: 1.75,
    cascadePath: 'clay-cascade-d',
    fallDuration: 15.8,
    fallDelay: -12.9,
    colorCycle: 1,
    colorDuration: 6.8,
    colorDelay: -4.9,
  },
  {
    id: 'percent-21',
    glyph: '%',
    left: '89%',
    textClass: 'text-[42px] md:text-[58px]',
    opacity: 0.6,
    depth: 1.85,
    cascadePath: 'clay-cascade-a',
    fallDuration: 16.2,
    fallDelay: -2.2,
    colorCycle: 2,
    colorDuration: 9.2,
    colorDelay: -4.1,
  },
  {
    id: 'pi-22',
    glyph: 'π',
    left: '93%',
    textClass: 'text-[44px] md:text-[60px]',
    opacity: 0.58,
    depth: 1.65,
    cascadePath: 'clay-cascade-b',
    fallDuration: 17.2,
    fallDelay: -7.6,
    colorCycle: 4,
    colorDuration: 10.4,
    colorDelay: -6.2,
  },
  {
    id: 'equals-23',
    glyph: '=',
    left: '91%',
    textClass: 'text-[46px] md:text-[64px]',
    opacity: 0.6,
    depth: 1.9,
    cascadePath: 'clay-cascade-c',
    fallDuration: 14.8,
    fallDelay: -10.3,
    colorCycle: 6,
    colorDuration: 11.2,
    colorDelay: -3.4,
  },
  {
    id: 'sigma-24',
    glyph: '∑',
    left: '88%',
    textClass: 'text-[42px] md:text-[58px]',
    opacity: 0.56,
    depth: 1.6,
    cascadePath: 'clay-cascade-d',
    fallDuration: 18.4,
    fallDelay: -15.1,
    colorCycle: 7,
    colorDuration: 8.1,
    colorDelay: -6.8,
  },
  {
    id: 'mul-25',
    glyph: '×',
    left: '95%',
    textClass: 'text-[40px] md:text-[54px]',
    opacity: 0.52,
    depth: 1.4,
    blur: 'blur-[0.3px]',
    cascadePath: 'clay-cascade-a',
    fallDuration: 19.0,
    fallDelay: -13.7,
    colorCycle: 8,
    colorDuration: 7.9,
    colorDelay: -6.1,
  },

  // Extra staggered waterfall fills so top & bottom edges always stay lively
  {
    id: 'plus-26',
    glyph: '+',
    left: '7%',
    textClass: 'text-[36px] md:text-[48px]',
    opacity: 0.44,
    depth: 1.2,
    blur: 'blur-[0.4px]',
    cascadePath: 'clay-cascade-b',
    fallDuration: 19.8,
    fallDelay: -8.9,
    colorCycle: 6,
    colorDuration: 8.3,
    colorDelay: -3.8,
  },
  {
    id: 'pi-27',
    glyph: 'π',
    left: '24%',
    textClass: 'text-[34px] md:text-[46px]',
    opacity: 0.36,
    depth: 0.9,
    blur: 'blur-[0.7px]',
    cascadePath: 'clay-cascade-c',
    fallDuration: 21.6,
    fallDelay: -1.4,
    colorCycle: 5,
    colorDuration: 9.7,
    colorDelay: -6.4,
    desktopOnly: true,
  },
  {
    id: 'sqrt-28',
    glyph: '√',
    left: '84%',
    textClass: 'text-[36px] md:text-[50px]',
    opacity: 0.46,
    depth: 1.3,
    blur: 'blur-[0.4px]',
    cascadePath: 'clay-cascade-d',
    fallDuration: 20.2,
    fallDelay: -6.7,
    colorCycle: 3,
    colorDuration: 7.5,
    colorDelay: -2.1,
  },
]

interface WaterfallGlyphNodeProps {
  item: WaterfallGlyphSpec
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
}

const WaterfallGlyphNode = memo(function WaterfallGlyphNode({
  item,
  pointerX,
  pointerY,
}: WaterfallGlyphNodeProps) {
  const range = 16 * item.depth
  const tiltRange = 9 * item.depth

  const x = useTransform(pointerX, [-1, 1], [-range, range])
  const y = useTransform(pointerY, [-1, 1], [-range * 0.8, range * 0.8])
  const rotateY = useTransform(pointerX, [-1, 1], [-tiltRange, tiltRange])
  const rotateX = useTransform(pointerY, [-1, 1], [tiltRange, -tiltRange])

  return (
    <motion.div
      data-clay-symbol={item.glyph}
      style={{
        top: 0,
        left: item.left,
        opacity: item.opacity,
        x,
        y,
        rotateX,
        rotateY,
        transformPerspective: 850,
      }}
      className={`absolute select-none will-change-transform ${
        item.desktopOnly ? 'hidden md:block' : ''
      } ${item.blur ?? ''}`}
    >
      {/* Continuous GPU waterfall stream from top (-16vh) past bottom (114vh) */}
      <div
        className="clay-cascade-wrapper"
        style={{
          animation: `${item.cascadePath} ${item.fallDuration}s linear ${item.fallDelay}s infinite`,
        }}
      >
        {/* Pure standalone 3D Satin Claymorphism character — no circles/tiles */}
        <span
          className={`clay-glyph-3d ${item.textClass}`}
          style={{
            animation: `clay-cycle-${item.colorCycle} ${item.colorDuration}s ease-in-out ${item.colorDelay}s infinite`,
          }}
        >
          {item.glyph}
        </span>
      </div>
    </motion.div>
  )
})

interface ClayMathUniverseProps {
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
}

/**
 * Memoized waterfall layer: receives only stable MotionValue refs so slide
 * transitions, card hovers, and modal toggles NEVER re-render or interrupt
 * any symbol's continuous streaming or color-transition animation.
 */
const ClayMathUniverse = memo(function ClayMathUniverse({
  pointerX,
  pointerY,
}: ClayMathUniverseProps) {
  return (
    <>
      {WATERFALL_GLYPHS.map((item) => (
        <WaterfallGlyphNode
          key={item.id}
          item={item}
          pointerX={pointerX}
          pointerY={pointerY}
        />
      ))}
    </>
  )
})

interface MathBackgroundProps {
  /** Current slide index – drives subtle deep parallax of the background layers */
  slideIndex?: number
}

/** Deterministic pseudo-random particle field (no Math.random at render) */
const PARTICLES = Array.from({ length: 34 }, (_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453
  const b = Math.sin(i * 78.233) * 24634.6345
  const r1 = a - Math.floor(a)
  const r2 = b - Math.floor(b)
  return {
    id: i,
    left: `${(r1 * 100).toFixed(1)}%`,
    top: `${(r2 * 100).toFixed(1)}%`,
    size: 2 + ((i * 7) % 4),
    duration: 5 + ((i * 13) % 7),
    delay: -((i * 3) % 9),
  }
})

export function MathBackground({ slideIndex = 0 }: MathBackgroundProps) {
  const layerShift = useSpring(slideIndex, { stiffness: 38, damping: 18, mass: 1.2 })
  const farX = useTransform(layerShift, (v) => -v * 5)
  const midX = useTransform(layerShift, (v) => -v * 11)
  const nearX = useTransform(layerShift, (v) => -v * 18)

  useEffect(() => {
    layerShift.set(slideIndex)
  }, [layerShift, slideIndex])

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const pointerX = useSpring(rawX, { stiffness: 70, damping: 24, mass: 0.7 })
  const pointerY = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.7 })

  const orbX = useTransform(pointerX, [-1, 1], [-22, 22])
  const orbY = useTransform(pointerY, [-1, 1], [-18, 18])

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return
      const nx = (event.clientX / window.innerWidth) * 2 - 1
      const ny = (event.clientY / window.innerHeight) * 2 - 1
      rawX.set(nx)
      rawY.set(ny)
    }

    const handlePointerLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [rawX, rawY])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden zerek-canvas-bg"
    >
      {/* Soft ambient satin depth orbs with gentle parallax drift */}
      <motion.div
        style={{ x: orbX, y: orbY }}
        className="absolute -top-28 -left-24 h-[440px] w-[440px] rounded-full opacity-45 blur-3xl"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 108, 255, 0.42) 0%, rgba(59, 45, 122, 0) 70%)',
          }}
        />
      </motion.div>

      <div
        className="absolute -bottom-32 -right-24 h-[520px] w-[520px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(114, 86, 232, 0.44) 0%, rgba(36, 27, 77, 0) 72%)',
        }}
      />
      <div
        className="absolute top-1/2 left-[26%] -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(167, 139, 250, 0.30) 0%, rgba(36, 27, 77, 0) 70%)',
        }}
      />

      {/* Animated gradient drift */}
      <div
        className="absolute inset-0 opacity-60 mix-blend-screen"
        style={{
          backgroundImage:
            'linear-gradient(115deg, rgba(91,63,214,0) 0%, rgba(139,108,255,0.20) 30%, rgba(59,45,122,0) 55%, rgba(167,139,250,0.16) 80%, rgba(91,63,214,0) 100%)',
          backgroundSize: '220% 220%',
          animation: 'zerek-bg-drift 26s ease-in-out infinite',
        }}
      />

      {/* Ambient glow orbs – far depth layer */}
      <motion.div style={{ x: farX }} className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.28, 0.5, 0.28] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[58%] left-[64%] h-[360px] w-[360px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(190,160,255,0.38) 0%, rgba(36,27,77,0) 70%)',
          }}
        />
        <motion.div
          animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[6%] left-[48%] h-[300px] w-[300px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255,160,230,0.22) 0%, rgba(36,27,77,0) 70%)',
          }}
        />
      </motion.div>

      {/* Floating particles – mid depth layer */}
      <motion.div style={{ x: midX }} className="absolute inset-0">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="zerek-particle absolute rounded-full bg-violet-100"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              boxShadow: '0 0 10px 2px rgba(196,181,253,0.55)',
              animation: `zerek-twinkle ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </motion.div>

      {/* Continuous 3D Satin Claymorphism Mathematical Waterfall (no circles/boxes) */}
      <motion.div style={{ x: nearX }} className="absolute inset-0">
        <ClayMathUniverse pointerX={pointerX} pointerY={pointerY} />
      </motion.div>

      {/* Subtle moving light beam */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-40vw', '140vw'] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear', repeatDelay: 5 }}
        className="absolute -top-[10%] h-[120%] w-[18vw] -skew-x-[18deg] opacity-[0.07]"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 50%, rgba(255,255,255,0) 100%)',
        }}
      />
    </div>
  )
}
