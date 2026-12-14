// Everything the app stores in Firestore, in one place.
//
// Firestore holds "documents" (JSON-like objects) inside "collections" (folders).
// This app uses one document per user, named after their Firebase user id (uid):
//
//   users/                      ← collection
//     {uid}                     ← document, e.g. users/Xb12...
//       displayName: "Takemi"
//       email: "you@example.com"
//       createdAt: <timestamp>
//       lastSeenAt: <timestamp>
//       progress: {
//         day: "2026-12-04",                                  ← the user's local date
//         decks: {},                                          ← no longer used
//         done: ["/flashcards/all/noun/food"],                ← decks finished that day
//       }
//       stats: {                                              ← kept for good, never reset
//         completed: { "/flashcards/DE/verb/humanAction": 3 }, ← times each deck was finished
//         mastery: { "DE:verb-drink": 4, "noun:food-water": 5 }, ← level 1–5 per language and card
//         reviewed: { "DE:verb-drink": "2026-12-14" },          ← last review, for the schedule
//       }
//
// The security rules (firestore.rules) let a signed-in user read and write only their own document.
import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from 'firebase/firestore/lite'
import type { User } from 'firebase/auth'
import { db } from './firebase'
import type { StoredProgress } from '@/sections/flashcards/deckProgress'
import type { StoredStats } from '@/sections/flashcards/deckStats'

export type UserDoc = {
  displayName?: string
  email?: string
  createdAt?: Timestamp
  lastSeenAt?: Timestamp
  progress?: StoredProgress
  stats?: Partial<StoredStats>
}

// A reference is the document's address. It doesn't read anything by itself.
const userRef = (uid: string) => doc(db, 'users', uid)

// READ: download the user's document. Returns null if it doesn't exist yet.
export async function getUserDoc(uid: string): Promise<UserDoc | null> {
  const snapshot = await getDoc(userRef(uid))
  return snapshot.exists() ? (snapshot.data() as UserDoc) : null
}

// CREATE or UPDATE, called on every sign-in and page load while signed in.
// setDoc with { merge: true } only writes the fields given and keeps the rest,
// so it creates the document the first time and just touches lastSeenAt after that.
export async function startUserSession(user: User): Promise<UserDoc | null> {
  const existing = await getUserDoc(user.uid)
  await setDoc(
    userRef(user.uid),
    {
      email: user.email,
      lastSeenAt: serverTimestamp(), // the time on Google's server, not the user's clock
      ...(!existing?.createdAt && { createdAt: serverTimestamp() }),
      // Google accounts come with a name. Email sign-ups write theirs in signUpWithEmail.
      ...(!existing?.displayName &&
        user.displayName && { displayName: user.displayName }),
    },
    { merge: true }
  )
  return existing
}

// UPDATE one field. updateDoc fails if the document doesn't exist; setDoc+merge never does.
export async function saveDisplayName(uid: string, displayName: string) {
  await setDoc(userRef(uid), { displayName }, { merge: true })
}

// UPDATE: replace the whole `progress` field (so decks removed locally are removed here too).
// mergeFields replaces just that field and keeps the rest, and unlike updateDoc it
// also works if the document doesn't exist yet.
export async function saveProgressToCloud(
  uid: string,
  progress: StoredProgress
) {
  await setDoc(userRef(uid), { progress }, { mergeFields: ['progress'] })
}

// UPDATE: replace the whole `stats` field, the same way as progress above
export async function saveStatsToCloud(uid: string, stats: StoredStats) {
  await setDoc(userRef(uid), { stats }, { mergeFields: ['stats'] })
}

// DELETE the user's document (used when they delete their account).
export async function deleteUserDoc(uid: string) {
  await deleteDoc(userRef(uid))
}
