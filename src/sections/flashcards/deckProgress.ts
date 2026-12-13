// Remembers which card each deck was on, so a refresh or a later visit resumes there.
// Progress only lasts for the current day: anything saved before 0:00 (local time) is ignored.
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
}

// Local date, not toISOString(), which is UTC and would reset at the wrong hour
const today = () => {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Today's decks from saved progress (local or cloud); anything from another day counts as empty
const todaysDecks = (stored: Partial<StoredProgress> | undefined) =>
  stored?.day === today() && typeof stored.decks === 'object'
    ? (stored.decks ?? {})
    : {}

const readDecks = (): Record<string, number> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? todaysDecks(JSON.parse(raw)) : {}
  } catch {
    return {}
  }
}

const writeDecks = (decks: Record<string, number>) => {
  try {
    const value: StoredProgress = { day: today(), decks }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  } catch {
    // storage unavailable (private mode, quota): progress just isn't saved
  }
  scheduleCloudSave()
}

// ---- Cloud copy (only while signed in) ----

let signedInUid: string | null = null
let cloudTimer: ReturnType<typeof setTimeout> | undefined

const saveToCloudNow = async () => {
  clearTimeout(cloudTimer)
  if (!signedInUid) return
  try {
    await saveProgressToCloud(signedInUid, { day: today(), decks: readDecks() })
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
// Merges both copies (furthest card wins for each deck) so nothing done on this device
// or another one is lost, then uploads the result.
export const connectProgressToCloud = async (
  uid: string,
  cloud: StoredProgress | undefined
) => {
  signedInUid = uid
  const merged = { ...todaysDecks(cloud) }
  for (const [deck, index] of Object.entries(readDecks()))
    merged[deck] = Math.max(index, merged[deck] ?? 0)
  writeDecks(merged)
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
}

// ---- What the deck screen uses (unchanged) ----

export const loadProgress = (deckKey: string): number => {
  const index = readDecks()[deckKey]
  return Number.isInteger(index) && index > 0 ? index : 0
}

export const saveProgress = (deckKey: string, index: number) => {
  writeDecks({ ...readDecks(), [deckKey]: index })
}

export const clearProgress = (deckKey: string) => {
  const decks = readDecks()
  delete decks[deckKey]
  writeDecks(decks)
}
