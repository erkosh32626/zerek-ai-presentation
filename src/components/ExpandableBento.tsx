import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion'
import { Maximize2, X } from 'lucide-react'
import { SLIDE_SPRING, STAGGER_CONTAINER, pickCardEntrance } from '../lib/motion'

export interface ExpandableCardItem {
  id: string
  title: string
  /** Optional rich/animated heading (e.g. CountUp) while keeping string title for accessibility */
  displayTitle?: ReactNode
  badge?: string
  icon?: ReactNode
  accent?: 'default' | 'highlight' | 'emerald' | 'amber'
  /** Compact content shown in the grid card */
  summary: ReactNode
  /** Rich expanded content shown when opened inside the right panel */
  expandedContent: ReactNode
}

interface ExpandableBentoStageProps {
  /** Unique namespace per slide to keep layoutId isolated */
  slideId: string
  /** Currently expanded item id, or null */
  expandedId: string | null
  /** Callback to update expanded id */
  onExpandedChange: (id: string | null) => void
  /** All expandable items in this right panel (used to resolve active overlay) */
  items: ExpandableCardItem[]
  /** Normal right-panel layout containing ExpandableBentoTile components */
  children: ReactNode
  className?: string
}

const ACCENT_CARD_CLASSES: Record<
  NonNullable<ExpandableCardItem['accent']>,
  string
> = {
  default: 'bento-clay-panel hover:border-white/35',
  highlight: 'bento-clay-panel bento-clay-highlight hover:border-violet-200/80',
  emerald: 'bento-clay-panel bento-clay-emerald hover:border-emerald-200/75',
  amber: 'bento-clay-panel bento-clay-amber hover:border-amber-200/65',
}

export function ExpandableBentoStage({
  slideId,
  expandedId,
  onExpandedChange,
  items,
  children,
  className = '',
}: ExpandableBentoStageProps) {
  const activeItem = expandedId
    ? items.find((item) => item.id === expandedId) ?? null
    : null

  useEffect(() => {
    if (!activeItem) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onExpandedChange(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown, true)
    return () => window.removeEventListener('keydown', handleKeyDown, true)
  }, [activeItem, onExpandedChange])

  return (
    <LayoutGroup id={`bento-group-${slideId}`}>
      <div className={`relative flex h-full w-full flex-col justify-center ${className}`}>
        {/* Base Staggered Grid Content */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate="visible"
          className={`flex w-full flex-col transition-opacity duration-200 ${
            activeItem ? 'pointer-events-none opacity-20 blur-[2px]' : 'opacity-100'
          }`}
        >
          {children}
        </motion.div>

        {/* Expanded Card Overlay contained strictly within the Right Panel */}
        <AnimatePresence>
          {activeItem && (
            <motion.div
              key="expanded-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => onExpandedChange(null)}
              className="absolute inset-0 z-30 flex items-center justify-center rounded-[30px]"
            >
              <motion.div
                layoutId={`bento-card-${slideId}-${activeItem.id}`}
                transition={SLIDE_SPRING}
                onClick={(e) => {
                  e.stopPropagation()
                  onExpandedChange(null)
                }}
                role="dialog"
                aria-modal="true"
                aria-label={activeItem.title}
                className={`relative flex max-h-full w-full cursor-pointer flex-col overflow-hidden p-6 sm:p-8 ${
                  ACCENT_CARD_CLASSES[activeItem.accent ?? 'default']
                }`}
                style={{
                  background:
                    activeItem.accent === 'highlight'
                      ? 'linear-gradient(145deg, rgba(124, 92, 245, 0.46) 0%, rgba(54, 38, 122, 0.92) 55%, rgba(36, 26, 84, 0.96) 100%)'
                      : activeItem.accent === 'emerald'
                        ? 'linear-gradient(145deg, rgba(16, 148, 114, 0.34) 0%, rgba(39, 31, 92, 0.94) 55%, rgba(30, 22, 72, 0.97) 100%)'
                        : 'linear-gradient(145deg, rgba(72, 55, 148, 0.92) 0%, rgba(44, 32, 98, 0.95) 55%, rgba(33, 24, 78, 0.97) 100%)',
                }}
              >
                {/* Header Row */}
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    {activeItem.badge && (
                      <span className="bento-inner-pill inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-violet-100">
                        {activeItem.icon}
                        <span>{activeItem.badge}</span>
                      </span>
                    )}
                    <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-[28px] leading-tight">
                      {activeItem.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    aria-label="Жабу"
                    title="Жабу (Esc)"
                    onClick={(e) => {
                      e.stopPropagation()
                      onExpandedChange(null)
                    }}
                    className="bento-inner-pill flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/90 transition hover:bg-white/25 hover:text-white"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>

                {/* Expanded Body */}
                <div className="overflow-y-auto pr-1 text-[15px] leading-relaxed text-violet-50/92 space-y-4">
                  {activeItem.expandedContent}
                </div>

                {/* Footer collapse hint */}
                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3 text-[12px] font-medium text-violet-200/80">
                  <span>Жабу үшін карточканы қайта басыңыз</span>
                  <span className="inline-flex items-center gap-1.5">
                    <kbd className="rounded-md border border-white/25 bg-white/12 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                      Esc
                    </kbd>
                    <span>немесе ×</span>
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  )
}

interface ExpandableBentoTileProps {
  slideId: string
  item: ExpandableCardItem
  isExpanded: boolean
  onExpand: (id: string) => void
  className?: string
  maxTilt?: number
}

export function ExpandableBentoTile({
  slideId,
  item,
  isExpanded,
  onExpand,
  className = '',
  maxTilt = 5,
}: ExpandableBentoTileProps) {
  const tileRef = useRef<HTMLButtonElement | null>(null)
  const [hovered, setHovered] = useState(false)

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.45 })
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.45 })

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (isExpanded) return
    const el = tileRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    el.style.setProperty('--spot-x', `${x}px`)
    el.style.setProperty('--spot-y', `${y}px`)

    const nx = x / rect.width - 0.5
    const ny = y / rect.height - 0.5
    rawRotateX.set(-ny * maxTilt * 2)
    rawRotateY.set(nx * maxTilt * 2)
  }

  const handleMouseEnter = () => {
    if (!isExpanded) setHovered(true)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <motion.div
      variants={pickCardEntrance(`${slideId}-${item.id}`)}
      style={{ transformPerspective: 900 }}
      className="w-full h-full"
    >
      <motion.button
        ref={tileRef}
        type="button"
        layoutId={isExpanded ? undefined : `bento-card-${slideId}-${item.id}`}
        onClick={() => {
          setHovered(false)
          rawRotateX.set(0)
          rawRotateY.set(0)
          onExpand(item.id)
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileTap={isExpanded ? undefined : { scale: 0.985 }}
        transition={SLIDE_SPRING}
        style={{
          rotateX: isExpanded ? 0 : rotateX,
          rotateY: isExpanded ? 0 : rotateY,
          transformPerspective: 900,
          transformStyle: 'preserve-3d',
        }}
        aria-expanded={isExpanded}
        className={`group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden p-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300/80 ${
          isExpanded ? 'opacity-0 pointer-events-none' : ''
        } ${ACCENT_CARD_CLASSES[item.accent ?? 'default']} ${className}`}
      >
        {/* Cursor-tracking Spotlight Border Glow & Soft Glass Sheen */}
        <span
          aria-hidden="true"
          className="bento-spotlight-border z-20"
          style={{ opacity: hovered && !isExpanded ? 1 : 0 }}
        />
        <span
          aria-hidden="true"
          className="bento-spotlight-surface z-0"
          style={{ opacity: hovered && !isExpanded ? 1 : 0 }}
        />

        {/* Top Row: Badge + Expand Icon */}
        <div className="relative z-10 mb-2.5 flex items-center justify-between gap-2">
          {item.badge ? (
            <span className="bento-inner-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide text-violet-100">
              {item.icon}
              <span>{item.badge}</span>
            </span>
          ) : (
            <div className="flex items-center gap-2 text-violet-200">
              {item.icon}
            </div>
          )}

          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/65 transition-all group-hover:border-white/35 group-hover:bg-white/20 group-hover:text-white"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Title & Summary */}
        <div className="relative z-10 flex flex-1 flex-col gap-1.5">
          <h3 className="font-display text-[17px] font-extrabold tracking-tight text-white sm:text-[18.5px] leading-snug">
            {item.displayTitle ?? item.title}
          </h3>
          <div className="text-[13.5px] leading-relaxed text-violet-100/86">
            {item.summary}
          </div>
        </div>
      </motion.button>
    </motion.div>
  )
}
