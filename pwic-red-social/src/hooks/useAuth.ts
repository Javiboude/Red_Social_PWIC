import { use } from 'react'
import { AuthContext } from '@/context/authContext'

// Hook para usar la sesión en cualquier componente
export function useAuth() {
  const ctx = use(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}
