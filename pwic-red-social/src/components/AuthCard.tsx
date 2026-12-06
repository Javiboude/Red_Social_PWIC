import type { ReactNode } from 'react'
import { LogoMark } from './Logo'

// Tarjeta que comparten el login y el registro
export function AuthCard({
  title,
  children,
  footer,
}: {
  title: string
  children: ReactNode
  footer: ReactNode
}) {
  return (
    <section className="bg-mist px-4 py-12">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-sm">
        <LogoMark className="mx-auto size-12" />
        <h1 className="mt-4 mb-6 text-center text-2xl font-semibold">{title}</h1>
        {children}
      </div>
      <p className="mt-6 text-center text-sm text-ink-muted">{footer}</p>
    </section>
  )
}
