import { Play } from 'lucide-react'
import { Link } from 'react-router'
import { APP_NAME, ROUTES } from '@/config'

// Icono del logo: el play dentro del cuadrado azul
export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <span className={`grid place-items-center rounded-[28%] bg-accent ${className}`}>
      <Play className="size-1/2 fill-white text-white" />
    </span>
  )
}

// Logo con el nombre, lleva a la landing
export function Logo() {
  return (
    <Link to={ROUTES.home} className="flex items-center gap-2">
      <LogoMark className="size-7" />
      <span className="text-lg font-semibold">{APP_NAME}</span>
    </Link>
  )
}
