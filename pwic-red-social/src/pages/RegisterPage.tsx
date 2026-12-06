import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { AuthCard } from '@/components/AuthCard'
import { TextField } from '@/components/TextField'
import { ROUTES } from '@/config'

// Formulario de registro con los campos del enunciado
export default function RegisterPage() {
  const navigate = useNavigate()

  // Todavía no se guardan cuentas, solo lleva al login
  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    navigate(ROUTES.login)
  }

  return (
    <AuthCard
      title="Crear cuenta"
      footer={
        <>
          ¿Ya tienes cuenta?{' '}
          <Link to={ROUTES.login} className="text-accent hover:underline">
            Inicia sesión
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField id="username" label="Nombre de usuario" required />
        <TextField id="fullName" label="Nombre completo" required />
        <TextField id="email" type="email" label="Email" required />
        <TextField id="phone" type="tel" label="Teléfono móvil" required />
        <TextField id="password" type="password" label="Contraseña" required />
        <TextField id="confirmPassword" type="password" label="Confirmar contraseña" required />

        <button
          type="submit"
          className="h-11 w-full rounded-full bg-accent text-white hover:bg-accent-hover"
        >
          Crear cuenta
        </button>
      </form>
    </AuthCard>
  )
}
