import { Link } from 'react-router'
import { ROUTES } from '@/config'
import { usersSeed } from '@/mocks/users'
import type { Video } from '@/types'

// Miniatura, título, autor y visitas de un vídeo. Lleva a su página
export function VideoCard({ video }: { video: Video }) {
  const author = usersSeed.find((u) => u.id === video.authorId)

  return (
    <Link to={ROUTES.video(video.id)} className="group block">
      <img
        src={video.thumbnailUrl}
        alt=""
        className="aspect-video w-full rounded-2xl bg-mist object-cover"
      />
      <div className="mt-3 flex gap-3">
        <img src={author?.avatarUrl} alt="" className="size-9 rounded-full object-cover" />
        <div>
          <h3 className="font-semibold group-hover:text-accent">{video.title}</h3>
          <p className="text-sm text-ink-muted">{author?.username}</p>
          <p className="text-sm text-ink-muted">
            {video.views.toLocaleString('es-ES')} visualizaciones
          </p>
        </div>
      </div>
    </Link>
  )
}
