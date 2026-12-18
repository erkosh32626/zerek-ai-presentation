import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { OverlayKind } from '../lib/transitions'

interface TransitionOverlayProps {
  kind: OverlayKind
  /** Changes on every navigation – restarts the overlay */
  nonce: number
  dir: 1 | -1
  duration: number
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  life: number
  hue: number
  lightness: number
}

/** Luminous canvas particle burst for the "Particle Dissolve" transition */
function ParticleBurst({ duration, dir }: { duration: number; dir: 1 | -1 }) {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.scale(dpr, dpr)

    const count = w < 700 ? 150 : 280
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: w * (0.08 + Math.random() * 0.84),
      y: h * (0.08 + Math.random() * 0.84),
      vx: (Math.random() * 2.4 + 0.6) * -dir * 1.5 + (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 2.2 - 0.4,
      r: 2 + Math.random() * 4,
      life: 0.6 + Math.random() * 0.4,
      hue: 245 + Math.random() * 75,
      lightness: 76 + Math.random() * 20,
    }))

    let raf = 0
    const start = performance.now()
    const total = duration * 1000

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / total)
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        const alive = Math.max(0, 1 - t / p.life)
        if (alive <= 0) continue
        const px = p.x
        const py = p.y
        p.x += p.vx * (1 + t * 2.6)
        p.y += p.vy * (1 + t * 1.5)

        ctx.strokeStyle = `hsla(${p.hue}, 100%, ${p.lightness}%, ${alive * 0.55})`
        ctx.lineWidth = Math.max(1, p.r * 0.55)
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()

        ctx.globalAlpha = alive * 0.95
        ctx.fillStyle = `hsl(${p.hue} 100% ${p.lightness}%)`
        ctx.shadowColor = `hsl(${p.hue} 100% 72%)`
        ctx.shadowBlur = 14
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * (0.45 + alive * 0.75), 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0
      if (t < 1) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [duration, dir])

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />
}

export function TransitionOverlay({ kind, nonce, dir, duration }: TransitionOverlayProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[15] overflow-hidden">
      <AnimatePresence>
        {kind === 'sweep' && (
          <motion.div
            key={`sweep-${nonce}`}
            initial={{ x: dir > 0 ? '-45%' : '145%', opacity: 1 }}
            animate={{ x: dir > 0 ? '145%' : '-45%', opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration * 0.95, ease: [0.65, 0, 0.35, 1] }}
            className="absolute -top-[10%] h-[120%] w-[34%] -skew-x-[16deg]"
            style={{
              background:
                'linear-gradient(90deg, rgba(167,139,250,0) 0%, rgba(196,181,253,0.4) 38%, rgba(255,255,255,0.88) 50%, rgba(196,181,253,0.4) 62%, rgba(167,139,250,0) 100%)',
              filter: 'blur(14px)',
              mixBlendMode: 'screen',
            }}
          />
        )}

        {kind === 'liquid' && (
          <motion.div
            key={`liquid-${nonce}`}
            initial={{
              scale: dir > 0 ? 0.15 : 2.3,
              opacity: 0.85,
              rotate: dir > 0 ? -18 : 18,
            }}
            animate={{
              scale: dir > 0 ? 2.4 : 0.15,
              opacity: [0.25, 0.9, 0],
              rotate: dir > 0 ? 24 : -24,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration, ease: [0.65, 0, 0.35, 1] }}
            style={{
              left: dir > 0 ? '85%' : '15%',
              top: '56%',
              borderRadius: '44% 56% 52% 48% / 46% 42% 58% 54%',
              boxShadow:
                '0 0 60px 16px rgba(167, 139, 250, 0.55), inset 0 0 50px 10px rgba(232, 121, 249, 0.45)',
              border: '3px solid rgba(233, 213, 255, 0.72)',
            }}
            className="absolute h-[56vmax] w-[56vmax] -translate-x-1/2 -translate-y-1/2"
          />
        )}

        {kind === 'circle' && (
          <motion.div
            key={`circle-${nonce}`}
            initial={{ scale: dir > 0 ? 0.04 : 2.5, opacity: 0.9 }}
            animate={{
              scale: dir > 0 ? 2.5 : 0.04,
              opacity: [0.3, 0.95, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration, ease: [0.65, 0, 0.35, 1] }}
            style={{
              boxShadow:
                '0 0 54px 12px rgba(196, 181, 253, 0.65), inset 0 0 36px 8px rgba(139, 92, 246, 0.45)',
              border: '3px solid rgba(255, 255, 255, 0.75)',
            }}
            className="absolute left-1/2 top-1/2 h-[65vmax] w-[65vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
          />
        )}

        {kind === 'diamond' && (
          <motion.div
            key={`diamond-${nonce}`}
            initial={{ scale: dir > 0 ? 0.05 : 2.4, rotate: 45, opacity: 0.9 }}
            animate={{
              scale: dir > 0 ? 2.4 : 0.05,
              rotate: 45,
              opacity: [0.25, 0.95, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration, ease: [0.65, 0, 0.35, 1] }}
            style={{
              boxShadow:
                '0 0 52px 12px rgba(56, 189, 248, 0.52), inset 0 0 34px 8px rgba(167, 139, 250, 0.48)',
              border: '3px solid rgba(224, 242, 254, 0.8)',
            }}
            className="absolute left-1/2 top-1/2 h-[54vmax] w-[54vmax] -translate-x-1/2 -translate-y-1/2 rounded-[26px]"
          />
        )}

        {kind === 'curtain' && (
          <motion.div key={`curtain-${nonce}`} className="absolute inset-0">
            <motion.div
              initial={{ x: dir > 0 ? '0%' : '-52vw', opacity: 0.9 }}
              animate={{ x: dir > 0 ? '-52vw' : '0%', opacity: [0.35, 0.95, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration, ease: [0.65, 0, 0.35, 1] }}
              className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-violet-200 to-transparent shadow-[0_0_24px_6px_rgba(196,181,253,0.8)]"
            />
            <motion.div
              initial={{ x: dir > 0 ? '0%' : '52vw', opacity: 0.9 }}
              animate={{ x: dir > 0 ? '52vw' : '0%', opacity: [0.35, 0.95, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration, ease: [0.65, 0, 0.35, 1] }}
              className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-fuchsia-200 to-transparent shadow-[0_0_24px_6px_rgba(232,121,249,0.75)]"
            />
          </motion.div>
        )}

        {kind === 'prism' && (
          <motion.div
            key={`prism-${nonce}`}
            initial={{ x: dir > 0 ? '-60%' : '60%', y: dir > 0 ? '60%' : '-60%', opacity: 0.9 }}
            animate={{ x: dir > 0 ? '60%' : '-60%', y: dir > 0 ? '-60%' : '60%', opacity: [0.25, 0.9, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration, ease: [0.65, 0, 0.35, 1] }}
            className="absolute left-1/2 top-1/2 h-[220vmax] w-[14vmax] -translate-x-1/2 -translate-y-1/2 rotate-45"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.35) 30%, rgba(255,255,255,0.8) 50%, rgba(232,121,249,0.38) 70%, transparent 100%)',
              filter: 'blur(12px)',
              mixBlendMode: 'screen',
            }}
          />
        )}

        {kind === 'vortex' && (
          <motion.div
            key={`vortex-${nonce}`}
            initial={{ scale: dir > 0 ? 0.3 : 1.9, rotate: dir > 0 ? -90 : 90, opacity: 0.85 }}
            animate={{ scale: dir > 0 ? 2.0 : 0.3, rotate: dir > 0 ? 90 : -90, opacity: [0.2, 0.75, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration, ease: [0.65, 0, 0.35, 1] }}
            className="absolute left-1/2 top-1/2 h-[64vmax] w-[64vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(196,181,253,0.45) 60deg, transparent 120deg, rgba(56,189,248,0.4) 210deg, transparent 270deg, rgba(244,114,182,0.4) 320deg, transparent 360deg)',
              filter: 'blur(24px)',
              mixBlendMode: 'screen',
            }}
          />
        )}

        {kind === 'particles' && (
          <motion.div
            key={`particles-${nonce}`}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
          >
            <ParticleBurst duration={duration} dir={dir} />
          </motion.div>
        )}

        {kind === 'letterbox' && (
          <motion.div key={`letterbox-${nonce}`} className="absolute inset-0">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: ['0vh', '13vh', '13vh', '0vh'] }}
              transition={{ duration: duration, times: [0, 0.3, 0.7, 1], ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#0d0824] to-[#0d0824]/70"
            />
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: ['0vh', '13vh', '13vh', '0vh'] }}
              transition={{ duration: duration, times: [0, 0.3, 0.7, 1], ease: 'easeInOut' }}
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d0824] to-[#0d0824]/70"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
