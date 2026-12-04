// Remembers which card each deck was on, so a refresh or a later visit resumes there.
// Progress only lasts for the current day: anything saved before 0:00 (local time) is ignored.

const STORAGE_KEY = 'flashcards:progress'

type StoredProgress = {
  day: string // local date, YYYY-MM-DD
  decks: Record<string, number> // deck path -> index of the card to show next
}

// Local date, not toISOString(), which is UTC and would reset at the wrong hour
const today = () => {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const readDecks = (): Record<string, number> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const stored = JSON.parse(raw) as Partial<StoredProgress>
    if (stored.day !== today() || typeof stored.decks !== 'object') return {}
    return stored.decks ?? {}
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
}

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
