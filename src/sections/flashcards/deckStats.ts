// Long-term study stats: how many times each deck was finished, and each card's
// mastery level (1–5) and last review day in each language. Never reset.
//
// Spaced repetition: a deck only shows the cards that are due. The swipe that
// sends a card away reviews it:
//   right -> up one level, left -> stays the same, down -> down one level
// and the card comes back once its new level's wait (REVIEW_AFTER_DAYS) has
// passed, counted from that day. Cards never reviewed are due straight away.
// Level 5 is "mastered": the card leaves its decks for good and is listed in the
// Archive instead. A card can be reviewed once a day per language; swiping it again
// the same day (e.g. after "See Previous Card") changes nothing.
//
// Like deckProgress, nothing is kept on the device: the copy here lives in memory,
// and while someone is signed in every change is also saved to their Firestore
// document (a moment later, so a run of swipes makes one write, not one per card).

import type { MLChange } from '@/hooks/useSwipeableCard'
import type { LanguageOptionsType } from '@/assets/Flashcards/Flashcards.type'
import { saveStatsToCloud } from '@/lib/userData'
import { today } from './deckProgress'

const CLOUD_SAVE_DELAY_MS = 1500
export const MIN_LEVEL = 1
export const MAX_LEVEL = 5

// Days to wait before a card at each level is due again (level 5 never is)
export const REVIEW_AFTER_DAYS: Record<number, number> = {
  1: 1,
  2: 3,
  3: 7,
  4: 21,
}

export type StoredStats = {
  completed: Record<string, number> // deck path -> times finished
  mastery: Record<string, number> // `${lang}:${cardId}` -> level 1..5
  reviewed: Record<string, string> // `${lang}:${cardId}` -> last review, YYYY-MM-DD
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

const empty = (): StoredStats => ({ completed: {}, mastery: {}, reviewed: {} })

// Whole days between two local dates (YYYY-MM-DD), b - a
const daysBetween = (a: string, b: string) => {
  const utc = (day: string) => {
    const [y, m, d] = day.split('-').map(Number)
    return Date.UTC(y, m - 1, d)
  }
  return Math.round((utc(b) - utc(a)) / 86_400_000)
}
const isDay = (value: unknown): value is string =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)

// Keeps only well-formed numbers from a saved copy
const clean = (stored: Partial<StoredStats> | undefined): StoredStats => {
  const numbers = (value: unknown) =>
    Object.fromEntries(
      Object.entries(
        typeof value === 'object' && value ? (value as object) : {}
      ).filter(([, n]) => Number.isInteger(n) && n > 0)
    ) as Record<string, number>
  const reviewed = Object.fromEntries(
    Object.entries(
      typeof stored?.reviewed === 'object' && stored.reviewed
        ? stored.reviewed
        : {}
    ).filter(([, day]) => isDay(day))
  )
  return {
    completed: numbers(stored?.completed),
    mastery: numbers(stored?.mastery),
    reviewed,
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
  // the later review of each card wins (dates compare as text)
  const reviewed = { ...saved.reviewed }
  for (const [key, day] of Object.entries(current.reviewed))
    if (!reviewed[key] || day > reviewed[key]) reviewed[key] = day
  const changedHere =
    Object.keys(current.completed).length > 0 ||
    Object.keys(current.reviewed).length > 0
  current = { completed, mastery, reviewed }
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

// Whether this card was already reviewed today (its next swipe today counts for nothing)
export const reviewedToday = (
  stats: StoredStats,
  lang: LanguageOptionsType,
  cardId: string
) => stats.reviewed[masteryKey(lang, cardId)] === today()

// Days until the card is due: 0 or less means due now; Infinity when mastered
export const daysUntilDue = (
  stats: StoredStats,
  lang: LanguageOptionsType,
  cardId: string
) => {
  const level = getMastery(stats, lang, cardId)
  if (level >= MAX_LEVEL) return Infinity
  const last = stats.reviewed[masteryKey(lang, cardId)]
  if (!last) return 0
  return REVIEW_AFTER_DAYS[level] - daysBetween(last, today())
}

export const isDue = (
  stats: StoredStats,
  lang: LanguageOptionsType,
  cardId: string
) => daysUntilDue(stats, lang, cardId) <= 0

// Records a swipe as today's review of the card, moving its level
export const reviewCard = (
  lang: LanguageOptionsType,
  cardId: string,
  change: MLChange
) => {
  if (reviewedToday(current, lang, cardId)) return
  const level = getMastery(current, lang, cardId)
  const step = change === 'up' ? 1 : change === 'down' ? -1 : 0
  const next = Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, level + step))
  const key = masteryKey(lang, cardId)
  write({
    ...current,
    mastery: { ...current.mastery, [key]: next },
    reviewed: { ...current.reviewed, [key]: today() },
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
