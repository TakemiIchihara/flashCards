// Keeps track of who is signed in and shares it with every component through useAuth().
import { useEffect, useState, type ReactNode } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { startUserSession } from '@/lib/userData'
import { connectProgressToCloud } from '@/sections/flashcards/deckProgress'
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
          try {
            const userDoc = await startUserSession(user) // read + create/update their document
            await connectProgressToCloud(user.uid, userDoc?.progress)
          } catch (error) {
            // Offline or similar: still signed in, progress just stays on this device for now
            console.warn('Could not load user data', error)
          }
        }
        setState({ user, ready: true })
      }),
    []
  )

  return <AuthContext value={state}>{children}</AuthContext>
}
