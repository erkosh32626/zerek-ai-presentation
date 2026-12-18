import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from 'framer-motion'
import jumpGif from '../assets/mascot/jump.gif'
import jumpPng from '../assets/mascot/jump.png'
import pointGif from '../assets/mascot/point.gif'
import pointPng from '../assets/mascot/point.png'
import thinkGif from '../assets/mascot/think.gif'
import thinkPng from '../assets/mascot/think.png'
import thumbGif from '../assets/mascot/thumb.gif'
import thumbPng from '../assets/mascot/thumb.png'
import waveGif from '../assets/mascot/wave.gif'
import wavePng from '../assets/mascot/wave.png'
import type { MascotSlotInfo, MascotSize } from '../lib/mascotContext'

export type MascotPose = 'wave' | 'think' | 'point' | 'jump' | 'thumb'

const POSES: MascotPose[] = ['wave', 'think', 'point', 'jump', 'thumb']

const MASCOT_GIFS: Record<MascotPose, string> = {
  wave: waveGif,
  think: thinkGif,
  point: pointGif,
  jump: jumpGif,
  thumb: thumbGif,
}

const MASCOT_PNGS: Record<MascotPose, string> = {
  wave: wavePng,
  think: thinkPng,
  point: pointPng,
  jump: jumpPng,
  thumb: thumbPng,
}

const SIZE_PX: Record<MascotSize, number> = { lg: 380, md: 318, sm: 220 }
const MOBILE_SIZE = 92
/** Image centre sits this far below the slot centre on desktop so that (bubble + owl) is centred */
const BUBBLE_OFFSET = 54

const MOVE_SPRING = { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 } as const

function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia('(min-width: 1024px)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const getDesktop = () => window.matchMedia('(min-width: 1024px)').matches
const getDesktopServer = () => true

/** Position of `el` relative to the page, ignoring CSS transforms (safe during 3D transitions) */
function layoutPos(el: HTMLElement) {
  let x = 0
  let y = 0
  let node: HTMLElement | null = el
  while (node) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y }
}

const bubbleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.45, y: 12, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      type: 'spring',
      stiffness: 380,
      damping: 20,
      delay: 0.25,
      delayChildren: 0.42,
      staggerChildren: 0.055,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.7,
    y: 6,
    filter: 'blur(6px)',
    transition: { duration: 0.18 },
  },
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

interface MascotLayerProps {
  slideId: number
  pose: MascotPose
  speech: string
  slots: Record<number, MascotSlotInfo | undefined>
  /** When false, owl smoothly fades out while GIFs keep looping in DOM */
  visible?: boolean
}

/**
 * Persistent Zerek owl. Lives above the slides, so the five GIFs stay mounted
 * (and keep looping infinitely) while pages transition. Only the position,
 * size, visibility, speech bubble and the visible pose cross-fade change.
 */
export function MascotLayer({
  slideId,
  pose,
  speech,
  slots,
  visible = true,
}: MascotLayerProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const reduce = useReducedMotion()
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktop, getDesktopServer)
  const [failed, setFailed] = useState<Partial<Record<MascotPose, boolean>>>({})

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const size = useMotionValue(SIZE_PX.lg)
  const placed = useRef(false)
  const baseYRef = useRef(0)

  const slot = slots[slideId]

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const scroller =
      slot && slot.el.isConnected
        ? (slot.el.closest('.slide-scroll') as HTMLElement | null)
        : null

    const measure = () => {
      const rootEl = root
      const w = rootEl.clientWidth
      const h = rootEl.clientHeight
      let tx: number
      let baseY: number
      let ts: number

      if (slot && slot.el.isConnected) {
        const rp = layoutPos(rootEl)
        const sp = layoutPos(slot.el)
        const sw = slot.el.offsetWidth
        const sh = slot.el.offsetHeight

        if (isDesktop) {
          const maxByHeight = Math.max(150, h - 150)
          ts = Math.min(SIZE_PX[slot.size], sw * 0.96, maxByHeight - BUBBLE_OFFSET * 1.6)
          tx = sp.x - rp.x + sw / 2
          baseY = sp.y - rp.y + sh / 2 + BUBBLE_OFFSET * (ts / SIZE_PX.md) * 0.9
        } else {
          // Mobile: anchor owl to the left side of the reserved top MascotSlot
          ts = MOBILE_SIZE
          tx = sp.x - rp.x + MOBILE_SIZE / 2 + 2
          baseY = sp.y - rp.y + sh / 2
        }
      } else if (!isDesktop) {
        ts = MOBILE_SIZE
        tx = 20 + MOBILE_SIZE / 2
        baseY = 62
      } else {
        return
      }

      baseYRef.current = baseY
      const scrollOffset = !isDesktop && scroller ? scroller.scrollTop : 0
      const ty = baseY - scrollOffset
      void w

      if (!placed.current || reduce) {
        x.jump(tx)
        y.jump(ty)
        size.jump(ts)
        placed.current = true
      } else {
        animate(x, tx, MOVE_SPRING)
        animate(y, ty, MOVE_SPRING)
        animate(size, ts, MOVE_SPRING)
      }
    }

    const handleScroll = () => {
      if (isDesktop || !scroller) return
      y.jump(baseYRef.current - scroller.scrollTop)
    }

    measure()

    const ro = new ResizeObserver(measure)
    ro.observe(root)
    if (slot?.el) ro.observe(slot.el)
    window.addEventListener('resize', measure)
    if (scroller) scroller.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      if (scroller) scroller.removeEventListener('scroll', handleScroll)
    }
  }, [slot, isDesktop, reduce, x, y, size])

  const words = speech.split(' ')

  return (
    <motion.div
      ref={rootRef}
      aria-live="polite"
      aria-hidden={!visible}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.9,
      }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      <motion.div style={{ x, y }} className="absolute top-0 left-0">
        <div className="relative -translate-x-1/2 -translate-y-1/2">
          {/* Speech Bubble Reveal: above owl on desktop, cleanly beside owl on mobile */}
          <AnimatePresence mode="wait">
            {visible && (
              <motion.div
                key={`${slideId}-${isDesktop ? 'd' : 'm'}`}
                variants={bubbleVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={
                  isDesktop
                    ? { transformOrigin: '30% 100%', width: 'max-content' }
                    : {
                        transformOrigin: '0% 50%',
                        left: 'calc(100% + 14px)',
                        top: '50%',
                        width: 'min(248px, calc(100vw - 144px))',
                      }
                }
                className={
                  isDesktop
                    ? 'absolute bottom-full left-1/2 z-20 mb-3 max-w-[330px] -translate-x-1/2'
                    : 'absolute z-20 -translate-y-1/2'
                }
              >
              <div className="imessage-bubble relative rounded-[20px] px-3.5 py-2.5 text-left lg:rounded-[24px] lg:px-5 lg:py-3.5">
                <div className="mb-0.5 flex items-center gap-1.5 lg:mb-1">
                  <span className="h-2 w-2 rounded-full bg-violet-500" />
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-violet-600 lg:text-[11px]">
                    Зерек
                  </span>
                </div>
                <p
                  aria-label={speech}
                  className="font-display text-[13px] font-bold leading-snug text-[#1E1545] lg:text-[16px]"
                >
                  {words.map((word, i) => (
                    <motion.span
                      key={`${word}-${i}`}
                      aria-hidden="true"
                      variants={wordVariants}
                      className="inline-block"
                    >
                      {word}
                      {i < words.length - 1 ? '\u00A0' : ''}
                    </motion.span>
                  ))}
                </p>

                {/* Curved iMessage tail: bottom-left on desktop, left-pointing on mobile */}
                {isDesktop ? (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 28 20"
                    className="pointer-events-none absolute -bottom-[14px] left-14 h-[18px] w-[26px]"
                  >
                    <path
                      d="M2 0 C6 0, 12 0, 26 0 C18 4, 15 11, 13 18 C11 10, 7 4, 2 0 Z"
                      fill="rgba(245, 241, 255, 0.96)"
                    />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 18 24"
                    className="pointer-events-none absolute top-1/2 -left-[12px] h-[20px] w-[14px] -translate-y-1/2"
                  >
                    <path
                      d="M18 2 C12 6, 6 9, 0 12 C6 15, 12 18, 18 22 Z"
                      fill="rgba(245, 241, 255, 0.96)"
                    />
                  </svg>
                )}
              </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Ambient halo */}
          <motion.div
            aria-hidden="true"
            style={{ width: size, height: size }}
            className="absolute top-0 left-0 rounded-full opacity-60 blur-3xl"
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(168, 138, 255, 0.5) 0%, rgba(108, 78, 219, 0.14) 55%, rgba(36, 27, 77, 0) 76%)',
              }}
            />
          </motion.div>

          {/* Gentle floating only — the GIFs themselves are never touched */}
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.div style={{ width: size, height: size }} className="relative">
              {POSES.map((p) => (
                <img
                  key={p}
                  src={failed[p] ? MASCOT_PNGS[p] : MASCOT_GIFS[p]}
                  alt={p === pose ? `Зерек маскот анимациясы — ${p}` : ''}
                  aria-hidden={p === pose ? undefined : true}
                  draggable={false}
                  onError={() => setFailed((prev) => ({ ...prev, [p]: true }))}
                  className="absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_24px_34px_rgba(12,6,38,0.58)]"
                  style={{
                    opacity: p === pose ? 1 : 0,
                    transition: 'opacity 520ms ease',
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Grounded floor shadow */}
          <motion.div
            aria-hidden="true"
            animate={reduce ? undefined : { scaleX: [1, 0.9, 1], opacity: [0.55, 0.36, 0.55] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-1/2 top-full -mt-3 h-3 w-20 -translate-x-1/2 rounded-full bg-[#11092E]/70 blur-lg lg:-mt-5 lg:h-4 lg:w-52 lg:blur-xl"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
