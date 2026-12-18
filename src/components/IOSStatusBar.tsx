import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Wifi } from 'lucide-react'
import type { SlideMeta } from '../data/slides'
import { TOTAL_SLIDES } from '../data/slides'

interface IOSStatusBarProps {
  currentSlide: SlideMeta
}

function formatTime(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}

export function IOSStatusBar({ currentSlide }: IOSStatusBarProps) {
  const [timeStr, setTimeStr] = useState<string>(() => formatTime(new Date()))

  useEffect(() => {
    const update = () => setTimeStr(formatTime(new Date()))
    const id = window.setInterval(update, 15000)
    return () => window.clearInterval(id)
  }, [])

  const totalPadded = String(TOTAL_SLIDES).padStart(2, '0')

  return (
    <header className="relative z-30 flex h-16 sm:h-[70px] w-full shrink-0 items-center justify-between px-5 sm:px-10 select-none">
      {/* Left: iOS Time */}
      <div className="flex items-center gap-2 text-[15px] sm:text-[17px] font-semibold tracking-tight text-white/95 tabular-nums">
        <span>{timeStr}</span>
      </div>

      {/* Center: Glossy Black Dynamic Island Capsule (enlarged for whiteboard/projector readability) */}
      <div className="pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          layout
          transition={{
            layout: {
              type: 'spring',
              stiffness: 440,
              damping: 30,
              mass: 0.75,
            },
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="dynamic-island relative flex h-[42px] sm:h-[50px] items-center gap-2.5 sm:gap-3.5 overflow-hidden rounded-full px-4 sm:px-7"
        >
          {/* Subtle front-facing camera sensor dot */}
          <span
            aria-hidden="true"
            className="relative flex h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 items-center justify-center rounded-full bg-[#1C1B2E] ring-1 ring-white/15"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/75" />
          </span>

          {/* Elastic slide indicator text */}
          <div className="relative flex items-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 10, scale: 0.92, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, scale: 0.92, filter: 'blur(4px)' }}
                transition={{
                  type: 'spring',
                  stiffness: 460,
                  damping: 28,
                }}
                className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap font-display text-[14px] sm:text-[17px] lg:text-[18px] font-bold tracking-tight text-white"
              >
                <span className="tabular-nums text-violet-300">
                  {currentSlide.number} / {totalPadded}
                </span>
                <span className="text-white/40">•</span>
                <span className="text-white">{currentSlide.shortTitle}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Live subtle violet activity pulse */}
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.95)]"
          />
        </motion.div>
      </div>

      {/* Right: Cellular Signal, Wi-Fi, Battery */}
      <div className="flex items-center gap-2.5 sm:gap-3 text-white/95">
        {/* Signal Bars */}
        <div className="hidden sm:flex items-end gap-[2.5px] h-3.5" aria-label="Желі сигналы">
          <span className="h-[5px] w-[3.5px] rounded-[1px] bg-white/90" />
          <span className="h-[8px] w-[3.5px] rounded-[1px] bg-white/90" />
          <span className="h-[11px] w-[3.5px] rounded-[1px] bg-white/90" />
          <span className="h-[14px] w-[3.5px] rounded-[1px] bg-white/95" />
        </div>

        {/* Wi-Fi */}
        <Wifi className="h-[16px] w-[16px] sm:h-[18px] sm:w-[18px] stroke-[2.3] text-white/95" aria-label="Wi-Fi" />

        {/* iOS Battery */}
        <div className="flex items-center gap-1.5" aria-label="Батарея 100%">
          <span className="hidden md:inline text-[13px] font-semibold text-white/90 tabular-nums">
            100%
          </span>
          <div className="flex items-center">
            <div className="relative flex h-[13px] w-[25px] items-center rounded-[4px] border border-white/80 p-[1.5px]">
              <div className="h-full w-full rounded-[1.5px] bg-white" />
            </div>
            <div className="ml-[1.5px] h-[5px] w-[2.5px] rounded-r-full bg-white/75" />
          </div>
        </div>
      </div>
    </header>
  )
}
