import { useParams } from 'react-router'

// Página de un vídeo
export default function VideoPage() {
  const { id } = useParams()
  return <h1 className="text-2xl font-semibold">Vídeo {id}</h1>
}
