import { useAuth } from '@/hooks/useAuth'

// TODO: Punto 5
export default function ProfilePage() {
  const { user, logout } = useAuth()

  return (
    <section className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Perfil de {user?.username} (Punto 5)</h1>
      <button
        onClick={logout}
        className="mt-6 rounded-full border border-line px-5 py-2 hover:bg-mist"
      >
        Cerrar sesión
      </button>
    </section>
  )
}
