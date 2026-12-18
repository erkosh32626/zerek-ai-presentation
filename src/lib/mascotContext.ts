import { createContext } from 'react'

export type MascotSize = 'lg' | 'md' | 'sm'

export interface MascotSlotInfo {
  el: HTMLElement
  size: MascotSize
}

export interface MascotSlotsApi {
  register: (slideId: number, info: MascotSlotInfo | null) => void
}

export const MascotSlotsContext = createContext<MascotSlotsApi>({
  register: () => undefined,
})

/** Which slide the surrounding subtree belongs to (needed while two slides overlap mid-transition) */
export const SlideIdContext = createContext<number>(0)
