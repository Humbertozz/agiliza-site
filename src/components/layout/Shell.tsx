import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { SiteFooter } from './SiteFooter.tsx'
import { SiteHeader } from './SiteHeader.tsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function ContactFab() {
  const { pathname } = useLocation()
  if (pathname === '/contato') return null
  return (
    <Link className="button contact-fab" to="/contato">
      Fale conosco
    </Link>
  )
}

export function Shell() {
  return (
    <div className="shell">
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <ScrollToTop />
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
      <ContactFab />
    </div>
  )
}
