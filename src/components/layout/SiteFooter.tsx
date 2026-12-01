import { Link } from 'react-router-dom'
import { uniqueCities } from '../../domain/catalog.ts'
import { company } from '../../domain/company.ts'
import { developments } from '../../domain/developments.ts'
import { Logo } from '../brand/Logo.tsx'

export function SiteFooter() {
  const cities = uniqueCities(developments)

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-note">{company.disclaimer}</p>
        </div>
        <div>
          <h2>Navegação</h2>
          <ul className="footer-links">
            <li><Link to="/">Início</Link></li>
            <li><Link to="/empreendimentos">Buscar</Link></li>
            <li><Link to="/sobre">A Agilize</Link></li>
            <li><Link to="/contato">Contato</Link></li>
          </ul>
        </div>
        <div>
          <h2>Cidades</h2>
          <ul className="footer-links">
            {cities.map((city) => (
              <li key={city}>
                <Link to={`/empreendimentos?cidade=${encodeURIComponent(city)}`}>{city}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Escritório</h2>
          <p>
            {company.addressLines[0]}
            <br />
            {company.addressLines[1]}
          </p>
          <p>{company.hours}</p>
          <p>
            {company.email}
            <br />
            {company.phone}
            <br />
            <span className="footer-note">{company.phoneNote}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
