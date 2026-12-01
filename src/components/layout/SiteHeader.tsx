import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Logo } from '../brand/Logo.tsx'

const LINKS = [
  { to: '/', label: 'Início', end: true },
  { to: '/empreendimentos', label: 'Buscar', end: false },
  { to: '/sobre', label: 'A Agilize', end: false },
  { to: '/contato', label: 'Contato', end: false },
] as const

export function SiteHeader() {
  const { pathname } = useLocation()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const navRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpenPath(null)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    navRef.current?.querySelector('a')?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" aria-label="Agilize Empreendimentos, início">
          <Logo />
        </Link>
        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-principal"
          onClick={() => setOpenPath((current) => (current === pathname ? null : pathname))}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
        <nav
          id="nav-principal"
          ref={navRef}
          className={open ? 'nav is-open' : 'nav'}
          aria-label="Principal"
        >
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                [link.to === '/contato' ? 'nav-cta' : '', isActive ? 'is-active' : ''].filter(Boolean).join(' ')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
