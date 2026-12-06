import { Outlet } from 'react-router'
import { FollowingSidebar } from '@/components/FollowingSidebar'
import { SearchBar } from '@/components/SearchBar'

// Layout con buscador y panel de seguidos (dashboard y vídeo)
export function AppLayout() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <SearchBar />

      <div className="mt-6 grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside>
          <FollowingSidebar />
        </aside>
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
