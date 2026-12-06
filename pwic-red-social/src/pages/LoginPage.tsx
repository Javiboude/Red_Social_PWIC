import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { AuthCard } from '@/components/AuthCard'
import { TextField } from '@/components/TextField'
import { ROUTES } from '@/config'
import { useAuth } from '@/hooks/useAuth'

// Formulario de inicio de sesión
export default function LoginPage() {
  const { login } = useAuth()
  const [remember, setRemember] = useState(false)

  // Al iniciar sesión el guard ya redirige al dashboard
  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    login(remember)
  }

  return (
    <AuthCard
      title="Iniciar sesión"
      footer={
        <>
          ¿No tienes cuenta?{' '}
          <Link to={ROUTES.register} className="text-accent hover:underline">
            Regístrate
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField id="identifier" label="Usuario o email" required />
        <TextField id="password" type="password" label="Contraseña" required />

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Mantener la sesión iniciada
        </label>

        <button
          type="submit"
          className="h-11 w-full rounded-full bg-accent text-white hover:bg-accent-hover"
        >
          Iniciar sesión
        </button>
      </form>
    </AuthCard>
  )
}
