import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import * as api from '../lib/api'

// Global auth state: the signed-in user and their JWT.
// Kept in sessionStorage so a page refresh does not sign the user out.
const STORAGE_KEY = 'jwt'
const AuthContext = createContext(null)

function tokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    return !payload.exp || payload.exp * 1000 <= Date.now()
  } catch {
    return true
  }
}

function loadSession() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY))
    if (saved?.token && saved?.user && !tokenExpired(saved.token)) return saved
  } catch {
    // ignore broken storage
  }
  sessionStorage.removeItem(STORAGE_KEY)
  return { token: null, user: null }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession)

  const saveSession = useCallback((next) => {
    if (next.token) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    else sessionStorage.removeItem(STORAGE_KEY)
    setSession(next)
  }, [])

  const signin = useCallback(
    async (email, password) => {
      const data = await api.signin({ email, password })
      saveSession({ token: data.token, user: data.user })
      return data.user
    },
    [saveSession],
  )

  const signup = useCallback(
    async ({ name, email, password }) => {
      await api.signup({ name, email, password })
      return signin(email, password)
    },
    [signin],
  )

  const signout = useCallback(async () => {
    try {
      await api.signout()
    } finally {
      saveSession({ token: null, user: null })
    }
  }, [saveSession])

  // Used when the server rejects an expired token.
  const clearSession = useCallback(
    () => saveSession({ token: null, user: null }),
    [saveSession],
  )

  const value = useMemo(
    () => ({
      user: session.user,
      token: session.token,
      isAuthenticated: Boolean(session.token),
      isAdmin: session.user?.role === 'admin',
      signin,
      signup,
      signout,
      clearSession,
    }),
    [session, signin, signup, signout, clearSession],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>.')
  return context
}
