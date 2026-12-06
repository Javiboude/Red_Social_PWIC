import { VideoGrid } from '@/components/VideoGrid'
import { videosSeed } from '@/mocks/videos'

// Los vídeos son de prueba, así que reparto los del mock entre los dos grids
export default function DashboardPage() {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="mb-5 text-2xl font-semibold">Vídeos de usuarios que sigues</h2>
        <VideoGrid videos={videosSeed.slice(0, 6)} />
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-semibold">Vídeos sugeridos</h2>
        <VideoGrid videos={videosSeed.slice(6)} />
      </section>
    </div>
  )
}
