import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { relatedDevelopments } from '../domain/catalog.ts'
import { company } from '../domain/company.ts'
import { developmentBySlug, developments } from '../domain/developments.ts'
import {
  constructionStage,
  formatCurrency,
  formatDelivery,
  leadUnit,
  priceFrom,
} from '../domain/format.ts'
import { SituationSketch } from '../components/brand/SituationSketch.tsx'
import { Plate } from '../components/brand/Plate.tsx'
import { DevelopmentCard } from '../components/catalog/DevelopmentCard.tsx'
import { StatusBadge } from '../components/catalog/StatusBadge.tsx'
import { ContactForm } from '../components/contact/ContactForm.tsx'
import { Simulator } from '../components/detail/Simulator.tsx'
import { UnitTable } from '../components/detail/UnitTable.tsx'
import { usePageTitle } from '../hooks/usePageTitle.ts'
import { NotFoundPage } from './NotFoundPage.tsx'

export function DevelopmentPage() {
  const { slug } = useParams()
  const development = developmentBySlug(slug)
  if (!development) {
    return (
      <NotFoundPage
        title="Empreendimento não encontrado"
        message="Esse endereço não está no portfólio ilustrativo."
      />
    )
  }
  return <DevelopmentSheet key={development.id} development={development} />
}

function DevelopmentSheet({ development }: { development: NonNullable<ReturnType<typeof developmentBySlug>> }) {
  usePageTitle(`${development.name} · Agilize`)
  const initial = leadUnit(development.units)
  const [unitId, setUnitId] = useState(initial?.id ?? '')
  const selected = development.units.find((unit) => unit.id === unitId) ?? initial
  const price = priceFrom(development.units)
  const progress = development.progress === null ? null : Math.min(100, Math.max(0, development.progress))
  const related = relatedDevelopments(developments, development)
  const options = developments.map((item) => ({ id: item.id, name: item.name }))

  return (
    <div className="page">
      <div className="container sheet">
        <header className="sheet-top">
          <div>
            <nav className="breadcrumb" aria-label="Trilha">
              <Link to="/">Início</Link>
              <span aria-hidden="true">/</span>
              <Link to="/empreendimentos">Empreendimentos</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{development.name}</span>
            </nav>
            <StatusBadge status={development.status} />
            <h1>{development.name}</h1>
            <p className="lede">{development.summary}</p>
          </div>
          <div className="sheet-offer">
            <p className="offer">
              <span>A partir de</span>
              <strong>{price === null ? '—' : formatCurrency(price)}</strong>
            </p>
            <dl className="facts">
              <div>
                <dt>Entrega</dt>
                <dd>{formatDelivery(development.delivery)}</dd>
              </div>
              <div>
                <dt>Código</dt>
                <dd>{development.code}</dd>
              </div>
              <div className="wide">
                <dt>Endereço</dt>
                <dd>{development.address}</dd>
              </div>
            </dl>
            <a className="button" href="#interesse">
              Registrar interesse
            </a>
          </div>
        </header>

        <div className="gallery">
          <div className="gallery-main">
            <Plate
              kind={initial?.kind ?? 'apartamento'}
              code={development.code}
              title={development.name}
              bedrooms={initial?.bedrooms}
            />
          </div>
          <Plate
            variant="planta"
            kind={initial?.kind ?? 'apartamento'}
            code={development.code}
            title={development.name}
            bedrooms={initial?.bedrooms}
          />
          <Plate
            variant="lazer"
            kind={initial?.kind ?? 'apartamento'}
            code={development.code}
            title={development.name}
          />
        </div>

        <div className="sheet-body">
          <div className="stack">
            <section>
              <h2>O empreendimento</h2>
              {development.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
            <section>
              <h2>Áreas comuns</h2>
              <ul className="amenity-list">
                {development.amenities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Memorial ilustrativo</h2>
              <ul className="memorial-list">
                {development.memorial.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            {progress !== null ? (
              <section>
                <h2>Andamento da obra</h2>
                <p>
                  {progress}% · {constructionStage(progress)}
                </p>
                <div
                  className="progress"
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Andamento da obra"
                >
                  <span style={{ width: `${progress}%` }} />
                </div>
              </section>
            ) : null}
          </div>
          <aside className="sheet-side">
            <h2>Situação</h2>
            <SituationSketch city={development.city} neighborhood={development.neighborhood} />
            <p className="fine-print">Croqui de localização ilustrativo, sem mapa oficial.</p>
          </aside>
        </div>

        <section className="stack">
          <div className="section-head">
            <h2>Plantas</h2>
            <p>Escolha uma linha para simular a parcela.</p>
          </div>
          <UnitTable units={development.units} selectedId={selected?.id ?? ''} onSelect={setUnitId} />
          {selected ? <Simulator unit={selected} /> : null}
        </section>

        <section className="stack" id="interesse">
          <div>
            <h2>Interesse neste empreendimento</h2>
            <p className="lede">
              A mensagem fica nesta tela. O telefone do escritório, {company.phone}, é ilustrativo.
            </p>
          </div>
          <ContactForm developments={options} initialDevelopmentId={development.id} idPrefix="interesse" />
        </section>

        {related.length > 0 ? (
          <section className="stack">
            <h2>Outros empreendimentos</h2>
            <div className="card-grid">
              {related.map((item) => (
                <DevelopmentCard key={item.id} development={item} units={item.units} headingLevel={3} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  )
}
