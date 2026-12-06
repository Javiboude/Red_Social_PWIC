import { usersSeed } from '@/mocks/users'

// Panel con los usuarios seguidos (de momento los del mock)
export function FollowingSidebar() {
  return (
    <nav aria-label="Usuarios seguidos" className="rounded-2xl bg-mist p-4">
      <h2 className="mb-3 text-sm font-semibold text-ink-muted">Siguiendo</h2>

      <ul className="space-y-1">
        {usersSeed.slice(1).map((u) => (
          <li key={u.id} className="flex items-center gap-3 px-2 py-1.5 text-sm">
            <img src={u.avatarUrl} alt="" className="size-8 rounded-full object-cover" />
            {u.username}
          </li>
        ))}
      </ul>
    </nav>
  )
}
