import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle.ts'

interface NotFoundPageProps {
  title?: string
  message?: string
}

export function NotFoundPage({
  title = 'Página não encontrada',
  message = 'Esse endereço não existe no site.',
}: NotFoundPageProps) {
  usePageTitle(`${title} · Agilize`)

  return (
    <div className="page">
      <div className="container page-intro">
        <p className="eyebrow">404</p>
        <h1>{title}</h1>
        <p className="lede">{message}</p>
        <Link className="button" to="/empreendimentos">
          Ver o portfólio
        </Link>
      </div>
    </div>
  )
}
