import { Link, NavLink } from 'react-router'
import { ROUTES } from '@/config'
import { useAuth } from '@/hooks/useAuth'
import { Logo } from './Logo'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-1.5 text-sm ${isActive ? 'bg-mist font-medium' : 'text-ink-muted hover:text-ink'}`

// Barra de arriba, cambia los enlaces según haya sesión o no
export function Navbar() {
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />

        {user ? (
          <div className="flex items-center gap-1">
            <NavLink to={ROUTES.dashboard} className={linkClass}>
              Dashboard
            </NavLink>
            <NavLink to={ROUTES.profile} className={linkClass}>
              Mi perfil
            </NavLink>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <NavLink to={ROUTES.login} className={linkClass}>
              Iniciar sesión
            </NavLink>
            <Link
              to={ROUTES.register}
              className="rounded-full bg-accent px-4 py-1.5 text-sm text-white hover:bg-accent-hover"
            >
              Crear cuenta
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
