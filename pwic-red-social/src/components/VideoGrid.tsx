import type { Video } from '@/types'
import { VideoCard } from './VideoCard'

// Pinta una lista de vídeos en forma de cuadrícula
export function VideoGrid({ videos }: { videos: Video[] }) {
  return (
    <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
      {videos.map((video) => (
        <li key={video.id}>
          <VideoCard video={video} />
        </li>
      ))}
    </ul>
  )
}
