import { Link } from 'react-router-dom'
import {
  availableCount,
  formatAreaRange,
  formatBedroomRange,
  formatCount,
  formatCurrency,
  formatDelivery,
  formatKindList,
  leadUnit,
  priceFrom,
} from '../../domain/format.ts'
import type { Development, Unit } from '../../domain/types.ts'
import { Plate } from '../brand/Plate.tsx'
import { StatusBadge } from './StatusBadge.tsx'

interface DevelopmentCardProps {
  development: Development
  units: readonly Unit[]
  headingLevel?: 2 | 3
}

export function DevelopmentCard({ development, units, headingLevel = 2 }: DevelopmentCardProps) {
  const Title = headingLevel === 3 ? 'h3' : 'h2'
  const lead = leadUnit(units)
  const price = priceFrom(units)
  const prefix = units.length > 1 ? 'A partir de' : 'Valor'

  return (
    <article className="dev-card">
      <Link className="dev-card-link" to={`/empreendimentos/${development.slug}`}>
        {lead ? (
          <Plate kind={lead.kind} code={development.code} title={development.name} />
        ) : null}
        <div className="dev-card-body">
          <div className="dev-card-kicker">
            <StatusBadge status={development.status} />
            <span>{development.code}</span>
          </div>
          <Title>{development.name}</Title>
          <p className="dev-card-place">
            {development.neighborhood} · {development.city}
          </p>
          <dl className="dev-card-meta">
            <div>
              <dt>Tipologia</dt>
              <dd>{formatKindList(units)}</dd>
            </div>
            <div>
              <dt>Dormitórios</dt>
              <dd>{formatBedroomRange(units)}</dd>
            </div>
            <div>
              <dt>Área</dt>
              <dd>{formatAreaRange(units)}</dd>
            </div>
            <div>
              <dt>Entrega</dt>
              <dd>{formatDelivery(development.delivery)}</dd>
            </div>
          </dl>
          <p className="dev-card-foot">
            <span>{formatCount(availableCount(units), 'unidade disponível', 'unidades disponíveis')}</span>
            <span className="dev-card-price">
              <span>{prefix}</span>
              <strong>{price === null ? '—' : formatCurrency(price)}</strong>
            </span>
          </p>
        </div>
      </Link>
    </article>
  )
}
