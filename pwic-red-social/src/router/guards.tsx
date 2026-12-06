import { Navigate, Outlet } from 'react-router'
import { ROUTES } from '@/config'
import { useAuth } from '@/hooks/useAuth'

// Si no hay sesión, al login
export function RequireAuth() {
  const { user } = useAuth()
  if (!user) return <Navigate to={ROUTES.login} replace />
  return <Outlet />
}

// Si ya hay sesión, al dashboard
export function GuestOnly() {
  const { user } = useAuth()
  if (user) return <Navigate to={ROUTES.dashboard} replace />
  return <Outlet />
}
