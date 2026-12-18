import { useCallback, useContext } from 'react'
import {
  MascotSlotsContext,
  SlideIdContext,
  type MascotSize,
} from '../lib/mascotContext'

const SLOT_HEIGHT: Record<MascotSize, string> = {
  lg: 'lg:h-[500px]',
  md: 'lg:h-[440px]',
  sm: 'lg:h-[300px]',
}

interface MascotSlotProps {
  size?: MascotSize
  className?: string
}

/**
 * Layout placeholder. The persistent owl (see MascotLayer) glides to this
 * element's position whenever its slide becomes active, so the GIF itself is
 * never unmounted or restarted when slides change.
 * On mobile (<1024px) it reserves a compact top banner strip so the owl and
 * side speech bubble never overlap slide cards.
 */
export function MascotSlot({ size = 'md', className = '' }: MascotSlotProps) {
  const slideId = useContext(SlideIdContext)
  const { register } = useContext(MascotSlotsContext)

  const ref = useCallback(
    (el: HTMLDivElement | null) => {
      register(slideId, el ? { el, size } : null)
    },
    [register, slideId, size],
  )

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-mascot-slot={slideId}
      className={`block h-[116px] w-full shrink-0 ${SLOT_HEIGHT[size]} ${className}`}
    />
  )
}
