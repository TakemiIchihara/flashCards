// Long-term study stats: how many times each deck was finished, and each card's
// mastery level (1–5) in each language. Unlike deckProgress these never reset.
//
// Mastery moves with the swipe that sends a card away:
//   right -> up one level, left -> stays the same, down -> down one level
// A card at level 5 is "mastered" and shows up in the Archive.
//
// Like deckProgress, nothing is kept on the device: the copy here lives in memory,
// and while someone is signed in every change is also saved to their Firestore
// document (a moment later, so a run of swipes makes one write, not one per card).

import type { MLChange } from '@/hooks/useSwipeableCard'
import type { LanguageOptionsType } from '@/assets/Flashcards/Flashcards.type'
import { saveStatsToCloud } from '@/lib/userData'

const CLOUD_SAVE_DELAY_MS = 1500
export const MIN_LEVEL = 1
export const MAX_LEVEL = 5

export type StoredStats = {
  completed: Record<string, number> // deck path -> times finished
  mastery: Record<string, number> // `${lang}:${cardId}` -> level 1..5
}

// The language a deck is studied in: 'noun' for the all-languages noun decks
export const masteryKey = (lang: LanguageOptionsType, cardId: string) =>
  `${lang}:${cardId}`

// Splits a mastery key back into its language and card id
export const parseMasteryKey = (key: string) => {
  const at = key.indexOf(':')
  return {
    lang: key.slice(0, at) as LanguageOptionsType,
    cardId: key.slice(at + 1),
  }
}

const empty = (): StoredStats => ({ completed: {}, mastery: {} })

// Keeps only well-formed numbers from a saved copy
const clean = (stored: Partial<StoredStats> | undefined): StoredStats => {
  const numbers = (value: unknown) =>
    Object.fromEntries(
      Object.entries(
        typeof value === 'object' && value ? (value as object) : {}
      ).filter(([, n]) => Number.isInteger(n) && n > 0)
    ) as Record<string, number>
  return {
    completed: numbers(stored?.completed),
    mastery: numbers(stored?.mastery),
  }
}

let current: StoredStats = empty()

// ---- Listening for changes (the home cards' counts, the Archive) ----

const listeners = new Set<() => void>()

export const subscribeStats = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

// The same object until something changes, as useSyncExternalStore needs
export const getStats = () => current

const write = (next: StoredStats) => {
  current = next
  listeners.forEach((listener) => listener())
  scheduleCloudSave()
}

// ---- Cloud copy (only while signed in) ----

let signedInUid: string | null = null
// false when the saved stats couldn't be read: uploading then could overwrite
// stats we never saw, so this visit's changes stay in memory
let cloudReadable = false
let cloudTimer: ReturnType<typeof setTimeout> | undefined

const saveToCloudNow = async () => {
  clearTimeout(cloudTimer)
  if (!signedInUid || !cloudReadable) return
  try {
    await saveStatsToCloud(signedInUid, current)
  } catch (error) {
    // offline or similar: the copy in memory still has it, and the next change retries
    console.warn('Could not save stats to the cloud', error)
  }
}

const scheduleCloudSave = () => {
  if (!signedInUid || !cloudReadable) return
  clearTimeout(cloudTimer)
  cloudTimer = setTimeout(saveToCloudNow, CLOUD_SAVE_DELAY_MS)
}

// Called once someone is signed in and their document has been read.
// Their saved stats are added to anything done in this visit before signing in.
// cloud: null when the document couldn't be read (nothing is uploaded then).
export const connectStatsToCloud = async (
  uid: string,
  cloud: Partial<StoredStats> | undefined | null
) => {
  signedInUid = uid
  cloudReadable = cloud !== null
  const saved = clean(cloud ?? undefined)
  const completed = { ...saved.completed }
  for (const [deck, times] of Object.entries(current.completed))
    completed[deck] = (completed[deck] ?? 0) + times
  // a level set during this visit is newer than the saved one
  const mastery = { ...saved.mastery, ...current.mastery }
  const changedHere =
    Object.keys(current.completed).length > 0 ||
    Object.keys(current.mastery).length > 0
  current = { completed, mastery }
  listeners.forEach((listener) => listener())
  if (changedHere) await saveToCloudNow()
}

// Called when signing out: uploads anything still waiting (unless the account is
// being deleted), then forgets the copy in memory so the next person starts fresh.
export const disconnectStatsFromCloud = async ({ save = true } = {}) => {
  if (save) await saveToCloudNow()
  clearTimeout(cloudTimer)
  signedInUid = null
  cloudReadable = false
  current = empty()
  listeners.forEach((listener) => listener())
}

// ---- What the deck screen and home use ----

export const getMastery = (
  stats: StoredStats,
  lang: LanguageOptionsType,
  cardId: string
) => stats.mastery[masteryKey(lang, cardId)] ?? MIN_LEVEL

export const applyMasteryChange = (
  lang: LanguageOptionsType,
  cardId: string,
  change: MLChange
) => {
  if (change === 'same') return
  const level = getMastery(current, lang, cardId)
  const next = Math.min(
    MAX_LEVEL,
    Math.max(MIN_LEVEL, level + (change === 'up' ? 1 : -1))
  )
  if (next === level) return
  write({
    ...current,
    mastery: { ...current.mastery, [masteryKey(lang, cardId)]: next },
  })
}

export const getTimesCompleted = (stats: StoredStats, deckPath: string) =>
  stats.completed[deckPath] ?? 0

export const addCompletion = (deckPath: string) => {
  write({
    ...current,
    completed: {
      ...current.completed,
      [deckPath]: getTimesCompleted(current, deckPath) + 1,
    },
  })
}

// Mastered cards (level 5), as their mastery keys
export const masteredKeys = (stats: StoredStats) =>
  Object.entries(stats.mastery)
    .filter(([, level]) => level >= MAX_LEVEL)
    .map(([key]) => key)
