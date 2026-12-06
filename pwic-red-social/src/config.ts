export const APP_NAME = 'Clipo'

// Todas las rutas en un sitio para no escribirlas a mano
export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/registro',
  dashboard: '/dashboard',
  profile: '/perfil',
  video: (id: string) => `/video/${id}`,
} as const
