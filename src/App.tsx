import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { FloatingDock } from './components/FloatingDock'
import { IOSStatusBar } from './components/IOSStatusBar'
import { MascotLayer } from './components/MascotLayer'
import { MathBackground } from './components/MathBackground'
import { TransitionOverlay } from './components/TransitionOverlay'
import { SLIDES } from './data/slides'
import {
  MascotSlotsContext,
  SlideIdContext,
  type MascotSlotInfo,
} from './lib/mascotContext'
import {
  EFFECTS,
  effectForNavigation,
  slideVariants,
  type EffectSpec,
  type OverlayKind,
  type TransitionCustom,
} from './lib/transitions'
import { Slide01Title } from './slides/Slide01Title'
import { Slide02Research } from './slides/Slide02Research'
import { Slide02WhyErrors } from './slides/Slide02WhyErrors'
import { Slide03Problem } from './slides/Slide03Problem'
import { Slide04Theory } from './slides/Slide04Theory'
import { Slide05ComparisonTable } from './slides/Slide05ComparisonTable'
import { Slide05Pipeline } from './slides/Slide05Pipeline'
import { Slide06LiveDemo } from './slides/Slide06LiveDemo'
import { Slide07Benchmark } from './slides/Slide07Benchmark'
import { Slide08Architecture } from './slides/Slide08Architecture'
import { Slide08Pilot } from './slides/Slide08Pilot'
import { Slide09Conclusion } from './slides/Slide09Conclusion'
import { Slide10Walkthrough } from './slides/Slide10Walkthrough'
import { Slide13TeacherAnalytics } from './slides/Slide13TeacherAnalytics'
import { Slide14Methodology } from './slides/Slide14Methodology'

interface NavState {
  index: number
  dir: 1 | -1
  nonce: number
  spec: EffectSpec
}

const SWIPE_MIN_DISTANCE = 56

export default function App() {
  const reduced = !!useReducedMotion()
  const [nav, setNav] = useState<NavState>({
    index: 0,
    dir: 1,
    nonce: 0,
    spec: EFFECTS[0],
  })
  const [overlay, setOverlay] = useState<OverlayKind>(null)
  const [slots, setSlots] = useState<Record<number, MascotSlotInfo | undefined>>({})
  const [isFullscreen, setIsFullscreen] = useState(false)

  const indexRef = useRef(0)
  const lockUntil = useRef(0)
  const overlayTimer = useRef<number | undefined>(undefined)
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const registerSlot = useCallback((slideId: number, info: MascotSlotInfo | null) => {
    setSlots((prev) => {
      if (info)
        return prev[slideId]?.el === info.el && prev[slideId]?.size === info.size
          ? prev
          : { ...prev, [slideId]: info }
      if (!prev[slideId]) return prev
      const next = { ...prev }
      delete next[slideId]
      return next
    })
  }, [])

  const goToSlide = useCallback(
    (target: number) => {
      const now = performance.now()
      const from = indexRef.current
      const to = Math.max(0, Math.min(SLIDES.length - 1, target))
      if (to === from || now < lockUntil.current) return

      const { spec, dir } = effectForNavigation(from, to, reduced)
      lockUntil.current = now + spec.duration * 1000 * 0.8
      indexRef.current = to
      setNav((prev) => ({ index: to, dir, nonce: prev.nonce + 1, spec }))

      window.clearTimeout(overlayTimer.current)
      setOverlay(spec.overlay)
      overlayTimer.current = window.setTimeout(
        () => setOverlay(null),
        spec.duration * 1000 + 250,
      )
    },
    [reduced],
  )

  const goNext = useCallback(() => goToSlide(indexRef.current + 1), [goToSlide])
  const goPrev = useCallback(() => goToSlide(indexRef.current - 1), [goToSlide])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen?.()
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => undefined)
    }
  }, [])

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return

      if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault()
        goNext()
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        goPrev()
      } else if (event.key === 'Home') {
        event.preventDefault()
        goToSlide(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        goToSlide(SLIDES.length - 1)
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault()
        toggleFullscreen()
      } else if (event.key >= '1' && event.key <= '9') {
        const idx = Number(event.key) - 1
        if (idx < SLIDES.length) {
          event.preventDefault()
          goToSlide(idx)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrev, goToSlide, toggleFullscreen])

  useEffect(() => () => window.clearTimeout(overlayTimer.current), [])

  /* Touch swipe: horizontal flick = prev / next (ignored on charts and expanded cards) */
  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const t = event.touches[0]
    const el = event.target as HTMLElement
    touchStart.current = el.closest('[data-no-swipe], [role="dialog"], .recharts-wrapper, table')
      ? null
      : { x: t.clientX, y: t.clientY }
  }

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const t = event.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) < SWIPE_MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.4) return
    if (dx < 0) goNext()
    else goPrev()
  }

  const currentSlide = SLIDES[nav.index]
  const custom: TransitionCustom = {
    effect: nav.spec.id,
    dir: nav.dir,
    duration: nav.spec.duration,
  }

  const renderSlide = (id: number) => {
    switch (id) {
      case 1:
        return <Slide01Title onStart={goNext} />
      case 2:
        return <Slide02WhyErrors />
      case 3:
        return <Slide02Research />
      case 4:
        return <Slide03Problem />
      case 5:
        return <Slide05ComparisonTable />
      case 6:
        return <Slide04Theory />
      case 7:
        return <Slide05Pipeline />
      case 8:
        return <Slide08Architecture />
      case 9:
        return <Slide06LiveDemo />
      case 10:
        return <Slide10Walkthrough />
      case 11:
        return <Slide07Benchmark />
      case 12:
        return <Slide08Pilot />
      case 13:
        return <Slide13TeacherAnalytics />
      case 14:
        return <Slide14Methodology />
      case 15:
        return <Slide09Conclusion onRestart={() => goToSlide(0)} />
      default:
        return <Slide01Title onStart={goNext} />
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <MascotSlotsContext.Provider value={{ register: registerSlot }}>
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative flex h-dvh w-screen flex-col overflow-hidden text-white"
        >
          {/* Continuous 3D Satin Claymorphism Mathematical Waterfall */}
          <MathBackground slideIndex={nav.index} />

          {/* Animated progress bar */}
          <div
            role="progressbar"
            aria-label="Презентация прогрессі"
            aria-valuemin={1}
            aria-valuemax={SLIDES.length}
            aria-valuenow={nav.index + 1}
            className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[3px] bg-white/10"
          >
            <motion.div
              initial={false}
              animate={{ scaleX: (nav.index + 1) / SLIDES.length }}
              transition={{ type: 'spring', stiffness: 140, damping: 22 }}
              style={{ transformOrigin: '0% 50%' }}
              className="h-full w-full bg-gradient-to-r from-violet-300 via-fuchsia-300 to-white shadow-[0_0_14px_rgba(196,181,253,0.9)]"
            />
          </div>

          {/* Top iOS Status Bar + Dynamic Island */}
          <IOSStatusBar currentSlide={currentSlide} />

          {/* Main 100vh slide viewport (3D perspective for cube / flip transitions) */}
          <main
            className="relative z-10 min-h-0 flex-1 overflow-hidden"
            style={{ perspective: 2200 }}
          >
            <AnimatePresence mode="sync" custom={custom} initial={false}>
              <motion.div
                key={currentSlide.id}
                custom={custom}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{ backfaceVisibility: 'hidden' }}
                className="slide-scroll absolute inset-0 flex items-start justify-center py-2 will-change-transform lg:items-center"
              >
                <SlideIdContext.Provider value={currentSlide.id}>
                  {renderSlide(currentSlide.id)}
                </SlideIdContext.Provider>
              </motion.div>
            </AnimatePresence>

            {/* 14-transition overlays (sweep, liquid, circle, diamond, curtain, prism, vortex, particles, letterbox) */}
            <TransitionOverlay
              kind={overlay}
              nonce={nav.nonce}
              dir={nav.dir}
              duration={nav.spec.duration}
            />

            {/* Persistent owl – always mounted (never restarts GIFs), hides smoothly on wide slides */}
            <MascotLayer
              slideId={currentSlide.id}
              pose={currentSlide.pose}
              speech={currentSlide.bubbleText}
              slots={slots}
              visible={currentSlide.showMascot}
            />
          </main>

          {/* Bottom Floating Glass Dock + iOS Home Indicator */}
          <FloatingDock
            currentIndex={nav.index}
            onSelect={goToSlide}
            onPrev={goPrev}
            onNext={goNext}
            isFullscreen={isFullscreen}
            onToggleFullscreen={toggleFullscreen}
          />
        </div>
      </MascotSlotsContext.Provider>
    </MotionConfig>
  )
}
