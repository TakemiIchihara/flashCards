// Remembers which card each deck was on, so going back to a deck resumes there,
// and which decks were finished today (the home screen's "Done" section).
// Both only last for the current day: anything saved before 0:00 in the user's own
// time zone is ignored, so every deck is back under "Haven't done" each morning.
//
// Nothing is kept on the device. The copy here lives in memory, so the cards read it
// instantly; while someone is signed in, every change is also saved to their
// Firestore document (a moment later, so swiping through ten cards makes one write,
// not ten), and that is what a reload or another device picks up again.
// Signed out, the resume spot only lasts until the page is reloaded, and finished
// decks aren't tracked at all.

import { saveProgressToCloud } from '@/lib/userData'

const CLOUD_SAVE_DELAY_MS = 1500

export type StoredProgress = {
  day: string // local date, YYYY-MM-DD
  decks: Record<string, number> // deck path -> index of the card to show next
  done?: string[] // deck paths finished today, in the order they were finished
}

type Today = { decks: Record<string, number>; done: string[] }

// Earlier versions kept progress in localStorage; clear any copy left behind
try {
  localStorage.removeItem('flashcards:progress')
} catch {
  // storage unavailable: nothing to clear
}

// Local date, not toISOString(), which is UTC and would reset at the wrong hour
const today = () => {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Today's progress from a saved copy; anything from another day counts as empty
const todays = (stored: Partial<StoredProgress> | undefined): Today => {
  if (stored?.day !== today()) return { decks: {}, done: [] }
  return {
    decks:
      typeof stored.decks === 'object' && stored.decks
        ? { ...stored.decks }
        : {},
    done: Array.isArray(stored.done)
      ? stored.done.filter((d) => typeof d === 'string')
      : [],
  }
}

let current: StoredProgress = { day: today(), decks: {}, done: [] }

const readToday = (): Today => todays(current)
const readDecks = () => readToday().decks

const writeToday = ({ decks, done }: Today) => {
  current = { day: today(), decks, done }
  notify()
  scheduleCloudSave()
}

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
// false when the user's saved progress couldn't be read: uploading then could
// overwrite progress we never saw, so this visit's progress stays in memory
let cloudReadable = false
let cloudTimer: ReturnType<typeof setTimeout> | undefined

const saveToCloudNow = async () => {
  clearTimeout(cloudTimer)
  if (!signedInUid || !cloudReadable) return
  try {
    await saveProgressToCloud(signedInUid, { day: today(), ...readToday() })
  } catch (error) {
    // offline or similar: the copy in memory still has it, and the next change retries
    console.warn('Could not save progress to the cloud', error)
  }
}

const scheduleCloudSave = () => {
  if (!signedInUid || !cloudReadable) return
  clearTimeout(cloudTimer)
  cloudTimer = setTimeout(saveToCloudNow, CLOUD_SAVE_DELAY_MS)
}

// Called once someone is signed in and their document has been read.
// Takes over their saved progress, keeping the furthest card for any deck they
// already opened in this visit before signing in, and uploads the result.
// cloud: null when the document couldn't be read; finished decks are then still
// tracked (Done works for this visit) but nothing is uploaded.
export const connectProgressToCloud = async (
  uid: string,
  cloud: StoredProgress | undefined | null
) => {
  signedInUid = uid
  cloudReadable = cloud !== null
  const fromCloud = todays(cloud ?? undefined)
  const decks = { ...fromCloud.decks }
  for (const [deck, index] of Object.entries(readDecks()))
    decks[deck] = Math.max(index, decks[deck] ?? 0)
  writeToday({ decks, done: fromCloud.done })
  await saveToCloudNow()
}

// Called when signing out. Uploads anything still waiting (unless the account is being
// deleted), then forgets the copy in memory so the next person starts fresh.
export const disconnectProgressFromCloud = async ({ save = true } = {}) => {
  if (save) await saveToCloudNow()
  clearTimeout(cloudTimer)
  signedInUid = null
  cloudReadable = false
  current = { day: today(), decks: {}, done: [] }
  notify()
}

// ---- What the deck screen uses ----

export const loadProgress = (deckKey: string): number => {
  const index = readDecks()[deckKey]
  return Number.isInteger(index) && index > 0 ? index : 0
}

export const saveProgress = (deckKey: string, index: number) => {
  writeToday({ ...readToday(), decks: { ...readDecks(), [deckKey]: index } })
}

// Finishing a deck forgets its spot, so the next visit starts over. Signed in, it
// also moves to the home screen's Done section until 0:00.
export const markDeckDone = (deckKey: string) => {
  const { decks, done } = readToday()
  delete decks[deckKey]
  writeToday({
    decks,
    done: !signedInUid || done.includes(deckKey) ? done : [...done, deckKey],
  })
}
