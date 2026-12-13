import { createContext, useContext } from 'react'

// Where the shared blob background is, in panels of the home carousel (1 = the
// second language, 1.25 = a quarter of the way from it to the third). Kept outside
// React state because the home carousel updates it on every scroll frame.
export type PositionStore = {
  get: () => number
  set: (position: number) => void
  subscribe: (listener: (position: number) => void) => () => void
}

export const createPositionStore = (): PositionStore => {
  let position = 0
  const listeners = new Set<(position: number) => void>()
  return {
    get: () => position,
    set: (next) => {
      position = next
      listeners.forEach((listener) => listener(next))
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

export type BackgroundContextValue = {
  position: PositionStore
  // true while the blob background is drawing; until then (or for good, if WebGL
  // isn't available) pages show a plain CSS gradient instead
  ready: boolean
  setReady: (ready: boolean) => void
}

export const BackgroundContext = createContext<BackgroundContextValue | null>(
  null
)

export const useBackground = () => {
  const value = useContext(BackgroundContext)
  if (!value)
    throw new Error('useBackground must be used inside <BackgroundProvider>')
  return value
}
