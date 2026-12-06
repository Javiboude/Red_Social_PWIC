// Tipos de los datos de la app
export interface User {
  id: string
  username: string
  fullName: string
  email: string
  phone: string
  avatarUrl: string
  bio: string
  followers: number
  createdAt: string
}

export interface Video {
  id: string
  title: string
  description: string
  thumbnailUrl: string
  videoUrl: string
  authorId: string
  views: number
  likes: number
  duration: number
  createdAt: string
}

export interface Comment {
  id: string
  videoId: string
  authorId: string
  text: string
  createdAt: string
}
