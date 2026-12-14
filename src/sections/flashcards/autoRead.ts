import { useSyncExternalStore } from 'react'
import { stopSpeech } from '@/utils/speak'

// Whether cards read themselves aloud: the words on the first flip, then the
// example on screen (and each example scrolled to). On by default; the switch
// above the card turns it off for the rest of the visit.
let on = true
const listeners = new Set<() => void>()

export const getAutoRead = () => on

export const setAutoRead = (next: boolean) => {
  if (next === on) return
  on = next
  if (!on) stopSpeech() // turning it off silences whatever is being read
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useAutoRead = () => useSyncExternalStore(subscribe, getAutoRead)
