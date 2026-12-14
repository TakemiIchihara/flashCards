// Every way a user can sign up, sign in, change their account or leave.
// None of these update the UI directly: Firebase notices the change and
// AuthProvider (onAuthStateChanged) tells the rest of the app.
import {
  createUserWithEmailAndPassword,
  deleteUser,
  EmailAuthProvider,
  GoogleAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { FirebaseError } from 'firebase/app'
import { auth } from '@/lib/firebase'
import { deleteUserDoc, saveDisplayName } from '@/lib/userData'
import { disconnectProgressFromCloud } from '@/sections/flashcards/deckProgress'
import { disconnectStatsFromCloud } from '@/sections/flashcards/deckStats'

// Creating an account signs the user in at once, before their name is saved.
// AuthProvider waits on this so the rest of the app never sees a nameless new user.
let pendingSignUp: Promise<void> = Promise.resolve()
export const signUpFinished = () => pendingSignUp.catch(() => {})

// SIGN UP with email: creates the account (Firebase signs them in right away), then saves their name
export function signUpWithEmail(name: string, email: string, password: string) {
  pendingSignUp = (async () => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(user, { displayName: name }) // name on the Firebase Auth account
    await saveDisplayName(user.uid, name) // and in our Firestore document
  })()
  return pendingSignUp
}

// SIGN IN with email
export async function signInWithEmail(email: string, password: string) {
  await signInWithEmailAndPassword(auth, email, password)
}

// SIGN IN (or sign up, the first time) with Google: opens Google's account chooser in a popup
export async function signInWithGoogle() {
  await signInWithPopup(auth, new GoogleAuthProvider())
}

// Emails a link to choose a new password (Firebase sends and hosts the whole flow)
export async function resetPassword(email: string) {
  await sendPasswordResetEmail(auth, email)
}

// MODIFY user info: change the name in both places it's kept
export async function changeDisplayName(name: string) {
  const user = auth.currentUser
  if (!user) throw new Error('Not signed in')
  await updateProfile(user, { displayName: name })
  await saveDisplayName(user.uid, name)
}

// LOG OUT: upload progress first (the database only accepts writes from a signed-in user)
export async function logOut() {
  await disconnectProgressFromCloud()
  await disconnectStatsFromCloud()
  await signOut(auth)
}

// DELETE the account and its data.
// Firebase only deletes accounts that signed in within the last few minutes, so first the user
// proves it's them again (their password, or Google's popup). Doing that before anything is
// deleted means a wrong password or a closed popup leaves the account untouched.
export async function deleteAccount(password?: string) {
  const user = auth.currentUser
  if (!user) throw new Error('Not signed in')

  if (password !== undefined) {
    const credential = EmailAuthProvider.credential(user.email!, password)
    await reauthenticateWithCredential(user, credential)
  } else {
    await reauthenticateWithPopup(user, new GoogleAuthProvider())
  }

  // The document goes before the account: once the account is gone, the rules no longer let us touch it
  await deleteUserDoc(user.uid)
  await disconnectProgressFromCloud({ save: false })
  await disconnectStatsFromCloud({ save: false })
  await deleteUser(user)
}

// Firebase reports problems as codes like "auth/wrong-password" (sign-in) or
// "permission-denied" (database); turn them into readable text
export function authErrorMessage(error: unknown): string {
  if (!(error instanceof FirebaseError))
    return 'Something went wrong. Please try again.'
  switch (error.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Wrong email or password.'
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.'
    case 'auth/invalid-email':
      return 'That email address doesn’t look right.'
    case 'auth/weak-password':
    case 'auth/password-does-not-meet-requirements':
      return 'Please choose a password with at least 6 characters.'
    case 'auth/missing-password':
      return 'Please enter a password.'
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google sign-in was closed before it finished.'
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google sign-in window. Allow popups for this site and try again.'
    case 'auth/account-exists-with-different-credential':
      return 'This email is already registered with a different sign-in method.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.'
    case 'auth/network-request-failed':
      return 'Network problem. Check your connection and try again.'
    case 'auth/requires-recent-login':
      return 'For your security, please log out, sign in again, then retry.'
    case 'auth/user-mismatch':
      return 'That’s a different Google account from the one you’re signed in with.'
    // Firestore (database) errors have no "auth/" prefix
    case 'permission-denied':
      return 'The database refused this request. Check the Firestore rules are published (Firebase console → Firestore Database → Rules).'
    case 'not-found':
      return 'The database wasn’t found. Check Firestore Database has been created in the Firebase console.'
    case 'unavailable':
      return 'Couldn’t reach the database. Check your connection and try again.'
    case 'auth/unauthorized-domain':
      return 'This website isn’t on the Firebase list of authorized domains yet.'
    default:
      return `Something went wrong (${error.code}).`
  }
}
