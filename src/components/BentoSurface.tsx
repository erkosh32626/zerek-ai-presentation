import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { STAGGER_ITEM } from '../lib/motion'

interface InteractiveBentoCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  staggered?: boolean
}

export function InteractiveBentoCard({
  children,
  className = '',
  maxTilt = 4.5,
  staggered = false,
}: InteractiveBentoCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [hovered, setHovered] = useState(false)

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.5 })
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.5 })

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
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

  const handleMouseEnter = () => setHovered(true)

  const handleMouseLeave = () => {
    setHovered(false)
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      variants={staggered ? STAGGER_ITEM : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: 'preserve-3d',
      }}
      className={`bento-clay-panel relative overflow-hidden ${className}`}
    >
      {/* Mouse spotlight border & surface glow */}
      <span
        aria-hidden="true"
        className="bento-spotlight-border z-20"
        style={{ opacity: hovered ? 1 : 0 }}
      />
      <span
        aria-hidden="true"
        className="bento-spotlight-surface z-10"
        style={{ opacity: hovered ? 1 : 0 }}
      />

      {children}
    </motion.div>
  )
}
