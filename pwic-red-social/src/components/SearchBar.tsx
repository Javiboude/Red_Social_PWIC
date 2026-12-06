import { Search } from 'lucide-react'

// Barra de búsqueda, de momento solo es visual
export function SearchBar() {
  return (
    <div className="relative">
      <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-muted" />
      <input
        type="search"
        placeholder="Buscar vídeos o usuarios"
        aria-label="Buscar vídeos o usuarios"
        className="h-11 w-full rounded-full bg-mist pr-4 pl-11 outline-none focus:ring-2 focus:ring-accent"
      />
    </div>
  )
}
