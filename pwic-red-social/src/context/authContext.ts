import { createContext } from 'react'
import type { User } from '@/types'

// Lo que se puede sacar del contexto de sesión
export interface AuthContextValue {
  user: User | null
  login: (remember: boolean) => void
  logout: () => void
}

// Contexto para tener la sesión en toda la app
export const AuthContext = createContext<AuthContextValue | null>(null)
