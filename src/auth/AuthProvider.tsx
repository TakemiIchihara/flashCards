// Keeps track of who is signed in and shares it with every component through useAuth().
import { useEffect, useState, type ReactNode } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { startUserSession, type UserDoc } from '@/lib/userData'
import {
  connectProgressToCloud,
  type StoredProgress,
} from '@/sections/flashcards/deckProgress'
import { connectStatsToCloud } from '@/sections/flashcards/deckStats'
import { signUpFinished } from './authActions'
import { AuthContext, type AuthState } from './useAuth'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // ready is false until Firebase has checked for a saved sign-in, so the app doesn't
  // flash "signed out" or open a deck before the cloud progress has arrived
  const [state, setState] = useState<AuthState>({ user: null, ready: false })

  useEffect(
    () =>
      // Firebase calls this on page load (with the remembered user, or null)
      // and again whenever someone signs in or out. It returns the "stop listening" function.
      onAuthStateChanged(auth, async (user: User | null) => {
        if (user) {
          await signUpFinished() // a brand-new email account: let it save the name first
          let cloud: StoredProgress | undefined | null
          let cloudStats: UserDoc['stats'] | null
          try {
            const userDoc = await startUserSession(user) // read + create/update their document
            cloud = userDoc?.progress
            cloudStats = userDoc?.stats
          } catch (error) {
            // Offline, or Firestore refused (e.g. its rules aren't published): still
            // signed in, and progress is tracked for this visit without the cloud copy
            console.warn('Could not load user data', error)
            cloud = null
            cloudStats = null
          }
          await connectProgressToCloud(user.uid, cloud)
          await connectStatsToCloud(user.uid, cloudStats)
        }
        setState({ user, ready: true })
      }),
    []
  )

  return <AuthContext value={state}>{children}</AuthContext>
}
