import { MessageCircle, UserPlus, Users } from 'lucide-react'
import { Link } from 'react-router'
import { ROUTES } from '@/config'
import { useAuth } from '@/hooks/useAuth'

const steps = [
  {
    icon: UserPlus,
    title: 'Crea tu cuenta',
    text: 'Regístrate gratis con tu email en menos de un minuto.',
  },
  {
    icon: Users,
    title: 'Sigue a creadores',
    text: 'Busca a la gente que te interesa y verás sus vídeos en tu dashboard.',
  },
  {
    icon: MessageCircle,
    title: 'Mira y comenta',
    text: 'Dale like a los vídeos que te gusten y deja tus comentarios.',
  },
]

// Página de inicio con la info de la red social
export default function LandingPage() {
  const { user } = useAuth()

  return (
    <>
      <section className="px-4 py-24 text-center">
        <h1 className="text-5xl font-semibold sm:text-6xl">Tus vídeos. Tu gente.</h1>
        <p className="mx-auto mt-6 max-w-xl text-xl text-ink-muted">
          Clipo es la red social para compartir vídeos y descubrir los de los creadores que te
          gustan.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          {user ? (
            <Link
              to={ROUTES.dashboard}
              className="rounded-full bg-accent px-6 py-3 text-white hover:bg-accent-hover"
            >
              Ir al dashboard
            </Link>
          ) : (
            <>
              <Link
                to={ROUTES.register}
                className="rounded-full bg-accent px-6 py-3 text-white hover:bg-accent-hover"
              >
                Crear cuenta gratis
              </Link>
              <Link to={ROUTES.login} className="rounded-full bg-mist px-6 py-3 hover:bg-line">
                Iniciar sesión
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="bg-mist px-4 py-20">
        <h2 className="text-center text-3xl font-semibold">¿Cómo funciona?</h2>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.title} className="rounded-3xl bg-white p-8">
              <step.icon className="size-8 text-accent" />
              <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-ink-muted">{step.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
