import { Link } from 'react-router'
import { ROUTES } from '@/config'

// Se ve si la ruta no existe
export default function NotFoundPage() {
  return (
    <section className="px-4 py-32 text-center">
      <h1 className="text-6xl font-semibold">404</h1>
      <p className="mt-4 text-ink-muted">Esta página no existe.</p>
      <Link to={ROUTES.home} className="mt-6 inline-block text-accent hover:underline">
        Volver al inicio
      </Link>
    </section>
  )
}
