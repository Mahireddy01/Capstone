import { createContext, useContext, useEffect, useState } from 'react'
import { api } from './api.js'

const Auth = createContext(null)
export const useAuth = () => useContext(Auth)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    api('/auth/me').then(setUser).catch(() => setUser(null)).finally(() => setChecking(false))
  }, [])

  const login = async (email, password) => setUser(await api('/auth/login', 'POST', { email, password }))
  const logout = async () => {
    await api('/auth/logout', 'POST')
    setUser(null)
  }

  if (checking) return <p className="center">Loading...</p>
  return <Auth.Provider value={{ user, login, logout }}>{children}</Auth.Provider>
}
