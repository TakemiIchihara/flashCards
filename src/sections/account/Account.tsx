// /account — the sign-in/sign-up form when signed out, the profile when signed in.
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import type { User } from 'firebase/auth'
import { useAuth } from '@/auth/useAuth'
import {
  authErrorMessage,
  changeDisplayName,
  deleteAccount,
  logOut,
  resetPassword,
  signInWithEmail,
  signInWithGoogle,
  signUpWithEmail,
} from '@/auth/authActions'
import { getUserDoc, type UserDoc } from '@/lib/userData'

const inputClass =
  'w-full rounded-full border border-current/30 bg-transparent px-4 py-2 outline-none focus:border-current'
const buttonClass =
  'w-full cursor-pointer rounded-full border px-4 py-2 disabled:cursor-default disabled:opacity-50'

export const Account = () => {
  const { user } = useAuth()
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <div className="flex w-full max-w-sm flex-col gap-4">
        {user ? <Profile user={user} /> : <SignInForm />}
      </div>
    </div>
  )
}

// Runs an async action with a busy flag and a readable error, shared by both forms below
const useAction = () => {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const run = async (action: () => Promise<unknown>, success = '') => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await action()
      setNotice(success)
    } catch (e) {
      setError(authErrorMessage(e))
    } finally {
      setBusy(false)
    }
  }
  const fail = (message: string) => {
    setNotice('')
    setError(message)
  }
  return { busy, error, notice, run, fail }
}

const Messages = ({ error, notice }: { error: string; notice: string }) => (
  <>
    {error && <p className="text-sm text-red-500">{error}</p>}
    {notice && <p className="text-sm">{notice}</p>}
  </>
)

// ---- Signed out ----

const SignInForm = () => {
  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { busy, error, notice, run, fail } = useAction()
  const isSignUp = mode === 'signUp'

  // When this succeeds, AuthProvider sees the new user and this page switches to <Profile />
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    run(() =>
      isSignUp
        ? signUpWithEmail(name.trim(), email, password)
        : signInWithEmail(email, password)
    )
  }

  const handleForgotPassword = () => {
    if (!email) return fail('Enter your email above first.')
    run(
      () => resetPassword(email),
      `If an account exists for ${email}, a reset link is on its way.`
    )
  }

  return (
    <>
      <h2 className="text-center text-2xl font-bold">
        {isSignUp ? 'Create an account' : 'Sign in'}
      </h2>
      <p className="text-center text-sm">
        Your progress is saved to your account, on any device.
      </p>

      <button
        className={buttonClass}
        disabled={busy}
        onClick={() => run(signInWithGoogle)}
      >
        Continue with Google
      </button>

      <div className="flex items-center gap-3 text-sm opacity-60">
        <hr className="flex-1" /> or <hr className="flex-1" />
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {isSignUp && (
          <input
            className={inputClass}
            placeholder="Name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <input
          className={inputClass}
          type="email"
          placeholder="Email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className={inputClass}
          type="password"
          placeholder={isSignUp ? 'Password (6+ characters)' : 'Password'}
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
          minLength={6}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className={buttonClass} type="submit" disabled={busy}>
          {isSignUp ? 'Create account' : 'Sign in'}
        </button>
      </form>

      <Messages error={error} notice={notice} />

      <div className="flex justify-between text-sm">
        <button
          className="cursor-pointer underline"
          onClick={() => setMode(isSignUp ? 'signIn' : 'signUp')}
        >
          {isSignUp ? 'I already have an account' : 'Create an account'}
        </button>
        {!isSignUp && (
          <button
            className="cursor-pointer underline"
            onClick={handleForgotPassword}
          >
            Forgot password?
          </button>
        )}
      </div>
    </>
  )
}

// ---- Signed in ----

const Profile = ({ user }: { user: User }) => {
  // PULL data: read this user's Firestore document once when the page opens
  const [userDoc, setUserDoc] = useState<UserDoc | null>(null)
  useEffect(() => {
    let cancelled = false
    getUserDoc(user.uid)
      .then((data) => !cancelled && setUserDoc(data))
      .catch((e) => console.warn('Could not load profile', e))
    return () => {
      cancelled = true
    }
  }, [user.uid])

  const [editing, setEditing] = useState(false)
  const [newName, setNewName] = useState('')
  const { busy, error, notice, run } = useAction()

  const displayName = userDoc?.displayName || user.displayName || 'there'
  const usesPassword = user.providerData.some(
    (p) => p.providerId === 'password'
  )

  // MODIFY data: update the name, then show it without reading the document again
  const handleRename = (e: FormEvent) => {
    e.preventDefault()
    const name = newName.trim()
    run(async () => {
      await changeDisplayName(name)
      setUserDoc((d) => ({ ...d, displayName: name }))
      setEditing(false)
    }, 'Name updated.')
  }

  // DELETE: asks again who they are (Firebase requires it), then removes the data and the account
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [password, setPassword] = useState('')
  const handleDelete = (e: FormEvent) => {
    e.preventDefault()
    run(() => deleteAccount(usesPassword ? password : undefined))
  }

  return (
    <>
      <h2 className="text-center text-2xl font-bold">Hi, {displayName}</h2>

      <dl className="flex flex-col gap-1 text-sm">
        <Row label="Email">{user.email}</Row>
        <Row label="Signed in with">
          {usesPassword ? 'Email & password' : 'Google'}
        </Row>
        {userDoc?.createdAt && (
          <Row label="Member since">
            {userDoc.createdAt.toDate().toLocaleDateString()}
          </Row>
        )}
        <Row label="Decks in progress today">
          {Object.keys(userDoc?.progress?.decks ?? {}).length}
        </Row>
      </dl>

      {editing ? (
        <form onSubmit={handleRename} className="flex flex-col gap-3">
          <input
            className={inputClass}
            placeholder="New name"
            required
            autoFocus
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <div className="flex gap-3">
            <button className={buttonClass} type="submit" disabled={busy}>
              Save
            </button>
            <button
              className={buttonClass}
              type="button"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button
          className={buttonClass}
          onClick={() => {
            setNewName(displayName === 'there' ? '' : displayName)
            setEditing(true)
          }}
        >
          Change name
        </button>
      )}

      {usesPassword && (
        <button
          className={buttonClass}
          disabled={busy}
          onClick={() =>
            run(() => resetPassword(user.email!), 'Password reset email sent.')
          }
        >
          Change password
        </button>
      )}

      <button
        className={buttonClass}
        disabled={busy}
        onClick={() => run(logOut)}
      >
        Log out
      </button>

      <Messages error={error} notice={notice} />

      {confirmingDelete ? (
        <form
          onSubmit={handleDelete}
          className="flex flex-col gap-3 rounded-3xl border border-red-500/50 p-4"
        >
          <p className="text-sm">
            This deletes your account and all saved progress. It can’t be
            undone.{' '}
            {usesPassword
              ? 'Enter your password to confirm.'
              : 'Google will ask you to confirm it’s you.'}
          </p>
          {usesPassword && (
            <input
              className={inputClass}
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          )}
          <div className="flex gap-3">
            <button
              className={`${buttonClass} border-red-500 text-red-500`}
              type="submit"
              disabled={busy}
            >
              Delete forever
            </button>
            <button
              className={buttonClass}
              type="button"
              onClick={() => {
                setConfirmingDelete(false)
                setPassword('')
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button
          className="cursor-pointer self-center text-sm text-red-500 underline"
          disabled={busy}
          onClick={() => setConfirmingDelete(true)}
        >
          Delete account
        </button>
      )}
    </>
  )
}

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex justify-between gap-4">
    <dt className="opacity-70">{label}</dt>
    <dd>{children}</dd>
  </div>
)
