import { useEffect, useState } from 'react'
import { animate } from 'framer-motion'

interface CountUpProps {
  to: number
  from?: number
  duration?: number
  delay?: number
  decimals?: number
  decimalSeparator?: string
  prefix?: string
  suffix?: string
  className?: string
}

export function CountUp({
  to,
  from = 0,
  duration = 1.15,
  delay = 0.15,
  decimals = 0,
  decimalSeparator = ',',
  prefix = '',
  suffix = '',
  className = '',
}: CountUpProps) {
  const [value, setValue] = useState<number>(from)

  useEffect(() => {
    const controls = animate(from, to, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setValue(latest),
    })
    return () => controls.stop()
  }, [from, to, duration, delay])

  const formatted =
    decimals > 0
      ? value.toFixed(decimals).replace('.', decimalSeparator)
      : String(Math.round(value))

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
