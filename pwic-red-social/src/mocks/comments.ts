import type { Comment } from '@/types'

// Comentarios de prueba
export const commentsSeed: Comment[] = [
  {
    id: 'c1',
    videoId: 'v1',
    authorId: 'u3',
    text: '¡Qué paisajes! Apuntado para el verano.',
    createdAt: '2026-11-29T10:00:00Z',
  },
  {
    id: 'c2',
    videoId: 'v1',
    authorId: 'u7',
    text: '¿Cuánto os costó en total?',
    createdAt: '2026-11-29T12:30:00Z',
  },
  {
    id: 'c3',
    videoId: 'v2',
    authorId: 'u5',
    text: 'Justo lo que necesitaba antes de comprarlo.',
    createdAt: '2026-12-01T09:00:00Z',
  },
  {
    id: 'c4',
    videoId: 'v2',
    authorId: 'u2',
    text: 'La batería me parece justita para viajar.',
    createdAt: '2026-12-01T11:15:00Z',
  },
  {
    id: 'c5',
    videoId: 'v3',
    authorId: 'u7',
    text: 'Hecha esta noche, ¡brutal!',
    createdAt: '2026-11-26T21:00:00Z',
  },
  {
    id: 'c6',
    videoId: 'v5',
    authorId: 'u3',
    text: 'Un clásico que nunca falla.',
    createdAt: '2026-10-11T09:00:00Z',
  },
  {
    id: 'c7',
    videoId: 'v6',
    authorId: 'u4',
    text: 'Me ha dejado KO, gracias Sara 😅',
    createdAt: '2026-12-03T09:00:00Z',
  },
]
