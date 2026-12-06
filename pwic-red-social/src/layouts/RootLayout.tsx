import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'

// Estructura común: navbar arriba, página en medio y footer abajo
export function RootLayout() {
  const { pathname } = useLocation()

  // Vuelve arriba al cambiar de página
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
