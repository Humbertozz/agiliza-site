import { Link } from 'react-router-dom'
import { uniqueCities } from '../domain/catalog.ts'
import { company } from '../domain/company.ts'
import { developments } from '../domain/developments.ts'
import { formatCount } from '../domain/format.ts'
import { usePageTitle } from '../hooks/usePageTitle.ts'

const PRINCIPLES = [
  {
    title: 'Fase visível',
    text: 'Lançamento, obra ou pronto para morar. Quando a obra já começou, o percentual e o estágio aparecem na prancha.',
  },
  {
    title: 'Planta antes do adjetivo',
    text: 'Área, dormitórios, suítes e vagas ficam na tabela. A fachada desta versão é um desenho, no lugar da foto.',
  },
  {
    title: 'Preço ao lado da unidade',
    text: 'Cada planta tem um valor ilustrativo. A simulação de parcela é uma conta de leitura, não uma proposta.',
  },
] as const

export function AboutPage() {
  usePageTitle('A Agilize · Agilize Empreendimentos')
  const cities = uniqueCities(developments)

  return (
    <div className="page">
      <div className="container about">
        <header className="page-intro">
          <p className="eyebrow">A empresa</p>
          <h1>A Agilize reúne a incorporação e o acompanhamento da obra.</h1>
          <p className="lede">
            O site mostra casas, apartamentos, coberturas e studios com a fase, a planta e o preço no mesmo lugar. O portfólio, os endereços e os valores são de demonstração.
          </p>
        </header>

        <img
          className="about-mark"
          src="/brand/agilize-lockup.png"
          alt="Marca Agilize Empreendimentos"
          width="180"
          height="199"
        />

        <ol className="principles">
          {PRINCIPLES.map((item) => (
            <li key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>

        <section className="stack">
          <h2>Onde esta demonstração está</h2>
          <ul className="city-list">
            {cities.map((city) => {
              const count = developments.filter((item) => item.city === city).length
              return (
                <li key={city}>
                  <Link to={`/empreendimentos?cidade=${encodeURIComponent(city)}`}>{city}</Link>
                  <span>{formatCount(count, 'empreendimento', 'empreendimentos')}</span>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="stack">
          <h2>Escritório</h2>
          <p>
            {company.addressLines[0]}
            <br />
            {company.addressLines[1]}
          </p>
          <p>
            {company.hours}
            <br />
            {company.email}
            <br />
            {company.phone} · {company.phoneNote}
          </p>
          <Link className="button" to="/contato">
            Falar com a Agilize
          </Link>
        </section>

        <p className="fine-print">{company.disclaimer}</p>
      </div>
    </div>
  )
}
