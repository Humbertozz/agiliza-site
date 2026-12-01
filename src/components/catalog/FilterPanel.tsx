import { useEffect, useState } from 'react'
import {
  activeFilterCount,
  hasActiveFilters,
  type CatalogQuery,
} from '../../domain/catalog.ts'
import { positiveNumberOrNull } from '../../domain/format.ts'
import { KIND_GROUP_LABEL, KINDS, STATUSES, STATUS_LABEL, type TypologyKind } from '../../domain/types.ts'

interface FilterPanelProps {
  query: CatalogQuery
  cities: readonly string[]
  onChange: (partial: Partial<CatalogQuery>) => void
  onReset: () => void
}

function toggle<T extends string>(values: readonly T[], value: T): T[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value]
}

function useDesktopLayout(): boolean {
  const query = '(min-width: 961px)'
  const [desktop, setDesktop] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setDesktop(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return desktop
}

export function FilterPanel({ query, cities, onChange, onReset }: FilterPanelProps) {
  const count = activeFilterCount(query)
  const desktop = useDesktopLayout()
  const [expanded, setExpanded] = useState(false)

  return (
    <details
      className="filters-disclosure"
      open={desktop || expanded}
      onToggle={(event) => {
        if (desktop) return
        setExpanded(event.currentTarget.open)
      }}
    >
      <summary>
        Filtros
        {count > 0 ? <span className="filters-count">{count}</span> : null}
      </summary>
      <div className="filters">
        <fieldset>
          <legend>Tipologia</legend>
          {KINDS.map((kind) => (
            <label className="check" key={kind}>
              <input
                type="checkbox"
                checked={query.kinds.includes(kind)}
                onChange={() => onChange({ kinds: toggle<TypologyKind>(query.kinds, kind) })}
              />
              {KIND_GROUP_LABEL[kind]}
            </label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Fase da obra</legend>
          {STATUSES.map((status) => (
            <label className="check" key={status}>
              <input
                type="checkbox"
                checked={query.statuses.includes(status)}
                onChange={() => onChange({ statuses: toggle(query.statuses, status) })}
              />
              {STATUS_LABEL[status]}
            </label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Cidade</legend>
          {cities.map((city) => (
            <label className="check" key={city}>
              <input
                type="checkbox"
                checked={query.cities.includes(city)}
                onChange={() => onChange({ cities: toggle(query.cities, city) })}
              />
              {city}
            </label>
          ))}
        </fieldset>

        <label className="field">
          <span>Dormitórios</span>
          <select
            value={query.minBedrooms ?? ''}
            onChange={(event) => onChange({ minBedrooms: positiveNumberOrNull(event.target.value) })}
          >
            <option value="">Qualquer</option>
            <option value="1">1 ou mais</option>
            <option value="2">2 ou mais</option>
            <option value="3">3 ou mais</option>
            <option value="4">4 ou mais</option>
          </select>
        </label>

        <fieldset>
          <legend>Preço (R$)</legend>
          <div className="field-pair">
            <label className="field">
              <span>Mínimo</span>
              <input
                inputMode="numeric"
                type="number"
                min="1"
                step="1000"
                value={query.minPrice ?? ''}
                onChange={(event) => onChange({ minPrice: positiveNumberOrNull(event.target.value) })}
              />
            </label>
            <label className="field">
              <span>Máximo</span>
              <input
                inputMode="numeric"
                type="number"
                min="1"
                step="1000"
                value={query.maxPrice ?? ''}
                onChange={(event) => onChange({ maxPrice: positiveNumberOrNull(event.target.value) })}
              />
            </label>
          </div>
        </fieldset>

        <label className="field">
          <span>Área mínima (m²)</span>
          <input
            inputMode="numeric"
            type="number"
            min="1"
            step="1"
            value={query.minArea ?? ''}
            onChange={(event) => onChange({ minArea: positiveNumberOrNull(event.target.value) })}
          />
        </label>

        <button className="button button-ghost" type="button" onClick={onReset} disabled={!hasActiveFilters(query)}>
          Limpar filtros
        </button>
      </div>
    </details>
  )
}
