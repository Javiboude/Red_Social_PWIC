import { APP_NAME } from '@/config'

const links = ['FAQ', 'Política de privacidad', 'Política de uso', 'Contacto']
const YEAR = new Date().getFullYear()

// Pie de página con los enlaces que pide el enunciado (no llevan a ningún sitio)
export function Footer() {
  return (
    <footer className="bg-mist text-sm text-ink-muted">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-ink hover:underline">
                {link}
              </a>
            </li>
          ))}
        </ul>
        <p>
          © {YEAR} {APP_NAME}
        </p>
      </div>
    </footer>
  )
}
