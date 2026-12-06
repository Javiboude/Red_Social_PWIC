import { useState, type ReactNode } from 'react'
import { usersSeed } from '@/mocks/users'
import type { User } from '@/types'
import { AuthContext } from './authContext'

const SESSION_KEY = 'clipo.session'

// Si se marcó "mantener sesión" el usuario está guardado en localStorage
function readSession(): User | null {
  const saved = localStorage.getItem(SESSION_KEY)
  return saved ? JSON.parse(saved) : null
}

// Guarda el usuario con sesión y las funciones de login y logout
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readSession)

  // Los datos son de prueba, así que siempre entra el usuario demo
  function login(remember: boolean) {
    const demoUser = usersSeed[0]
    if (remember) localStorage.setItem(SESSION_KEY, JSON.stringify(demoUser))
    setUser(demoUser)
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>
}
