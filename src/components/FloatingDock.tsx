import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react'
import { SLIDES, TOTAL_SLIDES } from '../data/slides'

interface FloatingDockProps {
  currentIndex: number
  onSelect: (index: number) => void
  onPrev: () => void
  onNext: () => void
  isFullscreen: boolean
  onToggleFullscreen: () => void
}

export function FloatingDock({
  currentIndex,
  onSelect,
  onPrev,
  onNext,
  isFullscreen,
  onToggleFullscreen,
}: FloatingDockProps) {
  const isFirst = currentIndex === 0
  const isLast = currentIndex === SLIDES.length - 1
  const totalPadded = String(TOTAL_SLIDES).padStart(2, '0')

  return (
    <footer className="relative z-30 flex w-full shrink-0 flex-col items-center gap-2 pb-3 pt-1 select-none px-2">
      {/* Floating Glass Dock */}
      <nav
        aria-label="Слайдтар навигациясы"
        className="ios-glass-dock flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-2 sm:gap-3 sm:px-4"
      >
        {/* Dynamic Counter 01 / 15 */}
        <span
          aria-label={`Слайд ${currentIndex + 1} / ${SLIDES.length}`}
          className="hidden min-w-[58px] pl-1 text-center font-display text-[12px] font-bold tabular-nums tracking-wide text-white/90 sm:block"
        >
          <motion.span
            key={currentIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block"
          >
            {SLIDES[currentIndex].number}
          </motion.span>
          <span className="text-white/45"> / {totalPadded}</span>
        </span>

        {/* Previous button */}
        <motion.button
          id="dock-prev-slide"
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          whileHover={
            isFirst
              ? undefined
              : { scale: 1.14, boxShadow: '0 0 18px rgba(196,181,253,0.7)' }
          }
          whileTap={isFirst ? undefined : { scale: 0.92 }}
          aria-label="Алдыңғы слайд"
          title="Алдыңғы слайд (←)"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors sm:h-8 sm:w-8 ${
            isFirst
              ? 'cursor-not-allowed border-white/10 bg-white/5 text-white/30'
              : 'cursor-pointer border-white/20 bg-white/12 text-white hover:bg-white/22'
          }`}
        >
          <ChevronLeft className="h-4 w-4 stroke-[2.4]" />
        </motion.button>

        {/* 15 Slide Indicator Dots */}
        <div className="flex items-center gap-1 sm:gap-1.5 px-0.5" role="tablist">
          {SLIDES.map((slide, idx) => {
            const active = idx === currentIndex
            return (
              <button
                key={slide.id}
                id={`dock-dot-${slide.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${slide.number} — ${slide.shortTitle}`}
                title={`${slide.number} / ${totalPadded} • ${slide.shortTitle}`}
                onClick={() => onSelect(idx)}
                className="group relative flex h-6 cursor-pointer items-center justify-center px-[1px] sm:px-0.5 focus:outline-none"
              >
                <motion.span
                  layout
                  transition={{
                    type: 'spring',
                    stiffness: 480,
                    damping: 30,
                  }}
                  className={`block h-1.5 sm:h-2 rounded-full transition-colors ${
                    active
                      ? 'w-5 sm:w-7 bg-white shadow-[0_0_12px_rgba(255,255,255,0.75)]'
                      : 'w-1.5 sm:w-2 bg-white/38 group-hover:bg-white/75'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* Next button */}
        <motion.button
          id="dock-next-slide"
          type="button"
          onClick={onNext}
          disabled={isLast}
          whileHover={
            isLast
              ? undefined
              : { scale: 1.14, boxShadow: '0 0 18px rgba(196,181,253,0.7)' }
          }
          whileTap={isLast ? undefined : { scale: 0.92 }}
          aria-label="Келесі слайд"
          title="Келесі слайд (→)"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors sm:h-8 sm:w-8 ${
            isLast
              ? 'cursor-not-allowed border-white/10 bg-white/5 text-white/30'
              : 'cursor-pointer border-white/20 bg-white/12 text-white hover:bg-white/22'
          }`}
        >
          <ChevronRight className="h-4 w-4 stroke-[2.4]" />
        </motion.button>

        <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-white/20" />

        {/* Fullscreen presentation mode */}
        <motion.button
          id="dock-fullscreen"
          type="button"
          onClick={onToggleFullscreen}
          whileHover={{ scale: 1.14, boxShadow: '0 0 18px rgba(196,181,253,0.7)' }}
          whileTap={{ scale: 0.92 }}
          aria-label={isFullscreen ? 'Толық экраннан шығу' : 'Толық экран режимі'}
          title={isFullscreen ? 'Толық экраннан шығу (F)' : 'Толық экран режимі (F)'}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/12 text-white transition-colors hover:bg-white/22 sm:h-8 sm:w-8"
        >
          {isFullscreen ? (
            <Minimize2 className="h-3.5 w-3.5 stroke-[2.4] sm:h-4 sm:w-4" />
          ) : (
            <Maximize2 className="h-3.5 w-3.5 stroke-[2.4] sm:h-4 sm:w-4" />
          )}
        </motion.button>
      </nav>

      {/* Thin White iOS Home Indicator */}
      <div
        aria-hidden="true"
        className="h-[5px] w-36 rounded-full bg-white/75 shadow-[0_1px_6px_rgba(0,0,0,0.3)]"
      />
    </footer>
  )
}
