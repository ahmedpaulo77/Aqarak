import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { api } from '../lib/api'

export type Role = 'ADMIN' | 'OWNER' | 'TENANT'

export interface User {
  userId: string
  email: string
  name: string
  role: Role
  ownerId?: string | null
  tenantId?: string | null
}

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<User>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('aqarak_token')
    if (!token) {
      setLoading(false)
      return
    }
    api<{ user: User }>('/auth/me')
      .then((res) => setUser(res.user))
      .catch(() => {
        localStorage.removeItem('aqarak_token')
        localStorage.removeItem('aqarak_refresh')
      })
      .finally(() => setLoading(false))
  }, [])

  const login = async (email: string, password: string) => {
    const res = await api<{ accessToken: string; refreshToken: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    localStorage.setItem('aqarak_token', res.accessToken)
    localStorage.setItem('aqarak_refresh', res.refreshToken)
    setUser(res.user)
    return res.user
  }

  const logout = () => {
    localStorage.removeItem('aqarak_token')
    localStorage.removeItem('aqarak_refresh')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
