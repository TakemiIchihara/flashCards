import { createContext, use } from 'react'
import type { User } from 'firebase/auth'

export type AuthState = {
  user: User | null // null when signed out
  ready: boolean // false until Firebase knows whether someone is signed in
}

export const AuthContext = createContext<AuthState>({
  user: null,
  ready: false,
})

// In any component: const { user } = useAuth()
export const useAuth = () => use(AuthContext)
