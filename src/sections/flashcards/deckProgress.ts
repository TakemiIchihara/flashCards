// Remembers which card each deck was on, so a refresh or a later visit resumes there,
// and which decks were finished today (the home screen's "Done" section).
// Both only last for the current day: anything saved before 0:00 in the user's own
// time zone is ignored, so every deck is back under "Haven't done" each morning.
//
// localStorage is always the fast copy the cards read from, so loading stays instant.
// While someone is signed in, every change is also copied to their Firestore document
// (a moment later, so swiping through ten cards makes one write, not ten).

import { saveProgressToCloud } from '@/lib/userData'

const STORAGE_KEY = 'flashcards:progress'
const CLOUD_SAVE_DELAY_MS = 1500

export type StoredProgress = {
  day: string // local date, YYYY-MM-DD
  decks: Record<string, number> // deck path -> index of the card to show next
  done?: string[] // deck paths finished today, in the order they were finished
}

type Today = { decks: Record<string, number>; done: string[] }

// Local date, not toISOString(), which is UTC and would reset at the wrong hour
const today = () => {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Today's progress from a saved copy (local or cloud); anything from another day counts as empty
const todays = (stored: Partial<StoredProgress> | undefined): Today => {
  if (stored?.day !== today()) return { decks: {}, done: [] }
  return {
    decks: typeof stored.decks === 'object' && stored.decks ? stored.decks : {},
    done: Array.isArray(stored.done)
      ? stored.done.filter((d) => typeof d === 'string')
      : [],
  }
}

const readToday = (): Today => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return todays(raw ? JSON.parse(raw) : undefined)
  } catch {
    return { decks: {}, done: [] }
  }
}
const readDecks = () => readToday().decks

const writeToday = ({ decks, done }: Today) => {
  try {
    const value: StoredProgress = { day: today(), decks, done }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  } catch {
    // storage unavailable (private mode, quota): progress just isn't saved
  }
  notify()
  scheduleCloudSave()
}
const writeDecks = (decks: Record<string, number>) =>
  writeToday({ ...readToday(), decks })

// ---- Listening for changes (the home screen's Done section) ----

const listeners = new Set<() => void>()
let midnightTimer: ReturnType<typeof setTimeout> | undefined

const notify = () => listeners.forEach((listener) => listener())

// At 0:00 local time today's progress turns into yesterday's, so tell listeners
// then too, and they re-read an empty day (checked again in case the timer is late)
const scheduleMidnight = () => {
  clearTimeout(midnightTimer)
  const next = new Date()
  next.setHours(24, 0, 0, 0)
  midnightTimer = setTimeout(
    () => {
      notify()
      scheduleMidnight()
    },
    next.getTime() - Date.now() + 1000
  )
}

export const subscribeProgress = (listener: () => void) => {
  listeners.add(listener)
  if (listeners.size === 1) scheduleMidnight()
  // a phone waking up after midnight: timers were paused, so check on return
  const onVisible = () => {
    if (document.visibilityState === 'visible') listener()
  }
  document.addEventListener('visibilitychange', onVisible)
  return () => {
    listeners.delete(listener)
    document.removeEventListener('visibilitychange', onVisible)
    if (listeners.size === 0) clearTimeout(midnightTimer)
  }
}

// The decks finished today. Returns the same array until it changes, as
// useSyncExternalStore needs.
let doneSnapshot: { key: string; done: string[] } = { key: '', done: [] }
export const getDoneDecks = () => {
  const done = readToday().done
  const key = `${today()}|${done.join('\n')}`
  if (key !== doneSnapshot.key) doneSnapshot = { key, done }
  return doneSnapshot.done
}

// ---- Cloud copy (only while signed in) ----

let signedInUid: string | null = null
let cloudTimer: ReturnType<typeof setTimeout> | undefined

const saveToCloudNow = async () => {
  clearTimeout(cloudTimer)
  if (!signedInUid) return
  try {
    await saveProgressToCloud(signedInUid, { day: today(), ...readToday() })
  } catch (error) {
    // offline or similar: the local copy still has it, and the next sign-in/page load uploads it
    console.warn('Could not save progress to the cloud', error)
  }
}

const scheduleCloudSave = () => {
  if (!signedInUid) return
  clearTimeout(cloudTimer)
  cloudTimer = setTimeout(saveToCloudNow, CLOUD_SAVE_DELAY_MS)
}

// Called once someone is signed in and their document has been read.
// Merges both copies (furthest card wins for each deck, and a deck finished on either
// counts as done) so nothing done on this device or another one is lost, then
// uploads the result.
export const connectProgressToCloud = async (
  uid: string,
  cloud: StoredProgress | undefined
) => {
  signedInUid = uid
  const fromCloud = todays(cloud)
  const local = readToday()
  const decks = { ...fromCloud.decks }
  for (const [deck, index] of Object.entries(local.decks))
    decks[deck] = Math.max(index, decks[deck] ?? 0)
  const done = [...new Set([...fromCloud.done, ...local.done])]
  writeToday({ decks, done })
  await saveToCloudNow()
}

// Called when signing out. Uploads anything still waiting (unless the account is being deleted),
// then forgets the local copy so the next person on this device starts fresh.
export const disconnectProgressFromCloud = async ({ save = true } = {}) => {
  if (save) await saveToCloudNow()
  clearTimeout(cloudTimer)
  signedInUid = null
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // storage unavailable: nothing to clear
  }
  notify()
}

// ---- What the deck screen uses ----

export const loadProgress = (deckKey: string): number => {
  const index = readDecks()[deckKey]
  return Number.isInteger(index) && index > 0 ? index : 0
}

export const saveProgress = (deckKey: string, index: number) => {
  writeDecks({ ...readDecks(), [deckKey]: index })
}

// Finishing a deck moves it to the home screen's Done section (until 0:00) and
// forgets its spot, so the next visit starts over
export const markDeckDone = (deckKey: string) => {
  const { decks, done } = readToday()
  delete decks[deckKey]
  writeToday({
    decks,
    done: done.includes(deckKey) ? done : [...done, deckKey],
  })
}
