// Connects the app to your Firebase project. Every other Firebase file imports `auth` or `db` from here.
//
// These values come from Firebase console → Project settings → Your apps → Web app.
// They are NOT secrets (unlike GOOGLE_TTS_API_KEY): every visitor's browser receives them.
// What protects users' data is the Firestore security rules (firestore.rules).
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
// "lite" Firestore: plain one-off reads and writes, much smaller to download than the full SDK
// (which adds realtime listeners and an offline cache this app doesn't need)
import { getFirestore } from 'firebase/firestore/lite'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  throw new Error(
    'Firebase config is missing: add the VITE_FIREBASE_* values to .env.local (and to Vercel), then restart the dev server.'
  )
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app) // who is signed in
export const db = getFirestore(app) // the database
