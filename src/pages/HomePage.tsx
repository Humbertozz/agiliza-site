import { Link } from 'react-router-dom'
import { availableHomes, spotlight, uniqueCities } from '../domain/catalog.ts'
import { developments } from '../domain/developments.ts'
import { formatCurrency, leadUnit, priceFrom } from '../domain/format.ts'
import { Plate } from '../components/brand/Plate.tsx'
import { DevelopmentCard } from '../components/catalog/DevelopmentCard.tsx'
import { StatusBadge } from '../components/catalog/StatusBadge.tsx'
import { usePageTitle } from '../hooks/usePageTitle.ts'

const HISTORY = [
  {
    year: '2009',
    title: 'Escritório em Aracaju',
    text: 'A demonstração começa com a incorporação própria e o acompanhamento da obra no mesmo escritório.',
  },
  {
    year: '2014',
    title: 'Casas na Barra',
    text: 'Entram os primeiros condomínios de casas em Barra dos Coqueiros, ainda com entrega acompanhada pela equipe.',
  },
  {
    year: '2018',
    title: 'Torres na orla',
    text: 'O portfólio passa a incluir apartamentos e coberturas na 13 de Julho e na Atalaia.',
  },
  {
    year: 'Hoje',
    title: 'Três cidades',
    text: 'Casas, apartamentos, coberturas e studios em Aracaju, Barra dos Coqueiros e Nossa Senhora do Socorro.',
  },
] as const

export function HomePage() {
  usePageTitle('Agilize Empreendimentos')
  const flagship = spotlight(developments)
  const cases = developments.filter((item) => item.id !== flagship?.id).slice(0, 3)
  const flagshipUnit = flagship ? leadUnit(flagship.units) : null
  const flagshipPrice = flagship ? priceFrom(flagship.units) : null
  const plans = developments.reduce((sum, item) => sum + item.units.length, 0)

  return (
    <div className="page">
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Incorporação e obra</p>
            <h1>Casas e apartamentos acompanhados da incorporação à entrega.</h1>
            <p className="lede">
              A Agilize apresenta a empresa, alguns empreendimentos e a história usada nesta demonstração. Os nomes, endereços e valores são ilustrativos.
            </p>
            <div className="hero-actions">
              <Link className="button" to="/empreendimentos">
                Buscar um empreendimento
              </Link>
              <a className="button button-ghost" href="#historia">
                Ver a história
              </a>
            </div>
          </div>
          {flagship && flagshipUnit ? (
            <article className="flagship">
              <Link className="flagship-link" to={`/empreendimentos/${flagship.slug}`}>
                <Plate kind={flagshipUnit.kind} code={flagship.code} title={flagship.name} />
                <div className="flagship-copy">
                  <StatusBadge status={flagship.status} />
                  <h2>{flagship.name}</h2>
                  <p>
                    {flagship.neighborhood} · {flagship.city}
                  </p>
                  <p className="offer">
                    <span>A partir de</span>
                    <strong>{flagshipPrice === null ? '—' : formatCurrency(flagshipPrice)}</strong>
                  </p>
                </div>
              </Link>
            </article>
          ) : null}
        </div>
      </section>

      <section className="section" aria-labelledby="numeros">
        <div className="container">
          <h2 id="numeros">A demonstração em números</h2>
          <dl className="stats">
            <div>
              <dt>Empreendimentos</dt>
              <dd>{developments.length}</dd>
            </div>
            <div>
              <dt>Cidades</dt>
              <dd>{uniqueCities(developments).length}</dd>
            </div>
            <div>
              <dt>Plantas</dt>
              <dd>{plans}</dd>
            </div>
            <div>
              <dt>Unidades disponíveis</dt>
              <dd>{availableHomes(developments)}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="casos">
        <div className="container">
          <div className="section-head">
            <h2 id="casos">Alguns empreendimentos</h2>
            <Link to="/empreendimentos">Abrir a busca</Link>
          </div>
          <div className="card-grid">
            {cases.map((item) => (
              <DevelopmentCard key={item.id} development={item} units={item.units} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="historia" aria-labelledby="historia-titulo">
        <div className="container">
          <div className="section-head">
            <h2 id="historia-titulo">História ilustrativa</h2>
            <Link to="/sobre">A empresa</Link>
          </div>
          <p className="lede">
            Os marcos abaixo organizam o relato desta versão. Não são o histórico oficial da incorporadora.
          </p>
          <ol className="history">
            {HISTORY.map((item) => (
              <li key={item.year}>
                <time dateTime={item.year === 'Hoje' ? undefined : item.year}>{item.year}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="buscar">
        <div className="container">
          <div className="invite">
            <div>
              <p className="eyebrow">Busca</p>
              <h2 id="buscar">
                Se quiser ver mais informações de um empreendimento, busque por cidade, tipologia e fase da obra.
              </h2>
              <p className="lede">
                A busca abre o portfólio completo, com plantas, preços ilustrativos e o andamento de cada obra.
              </p>
            </div>
            <Link className="button button-on-dark" to="/empreendimentos">
              Abrir a busca
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="falar">
        <div className="container contact-strip">
          <div>
            <p className="eyebrow">Contato</p>
            <h2 id="falar">Fale sobre uma planta ou uma visita.</h2>
            <p className="lede">O formulário registra o interesse nesta versão, sem enviar a um servidor.</p>
          </div>
          <Link className="button" to="/contato">
            Abrir o contato
          </Link>
        </div>
      </section>
    </div>
  )
}
