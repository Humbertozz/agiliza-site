import { chipsForQuery, type CatalogQuery } from '../../domain/catalog.ts'

interface ActiveChipsProps {
  query: CatalogQuery
  onReplace: (next: CatalogQuery) => void
}

export function ActiveChips({ query, onReplace }: ActiveChipsProps) {
  const chips = chipsForQuery(query)
  if (chips.length === 0) return null

  return (
    <ul className="chips" aria-label="Filtros ativos">
      {chips.map((chip) => (
        <li key={chip.id}>
          <button type="button" className="chip" aria-label={`Remover filtro ${chip.label}`} onClick={() => onReplace(chip.next)}>
            {chip.label}
            <span aria-hidden="true">×</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
