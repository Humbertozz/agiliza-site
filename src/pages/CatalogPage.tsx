import { searchCatalog, uniqueCities } from '../domain/catalog.ts'
import { developments } from '../domain/developments.ts'
import { formatCount } from '../domain/format.ts'
import { isSort, SORTS, SORT_LABEL } from '../domain/types.ts'
import { ActiveChips } from '../components/catalog/ActiveChips.tsx'
import { DevelopmentCard } from '../components/catalog/DevelopmentCard.tsx'
import { FilterPanel } from '../components/catalog/FilterPanel.tsx'
import { useCatalogQuery } from '../hooks/useCatalogQuery.ts'
import { usePageTitle } from '../hooks/usePageTitle.ts'

export function CatalogPage() {
  usePageTitle('Buscar · Agilize')
  const { query, update, replace, reset } = useCatalogQuery()
  const matches = searchCatalog(developments, query)
  const cities = uniqueCities(developments)

  return (
    <div className="page">
      <div className="container">
        <header className="page-intro">
          <p className="eyebrow">Busca</p>
          <h1>Buscar um empreendimento</h1>
          <p className="lede">Filtre por cidade, tipologia, fase da obra, dormitórios, preço e área.</p>
        </header>

        <div className="toolbar">
          <label className="field">
            <span>Busca</span>
            <input
              type="search"
              value={query.text}
              placeholder="Nome, bairro ou cidade"
              onChange={(event) => update({ text: event.target.value })}
            />
          </label>
          <p className="result-count" aria-live="polite">
            {formatCount(matches.length, 'empreendimento', 'empreendimentos')}
          </p>
          <label className="field">
            <span>Ordenar</span>
            <select
              value={query.sort}
              onChange={(event) => {
                const value = event.target.value
                if (isSort(value)) update({ sort: value })
              }}
            >
              {SORTS.map((sort) => (
                <option key={sort} value={sort}>
                  {SORT_LABEL[sort]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <ActiveChips query={query} onReplace={replace} />

        <div className="catalog-layout">
          <FilterPanel query={query} cities={cities} onChange={update} onReset={reset} />
          <div>
            {matches.length === 0 ? (
              <div className="empty">
                <h2>Nenhum empreendimento combina com esses filtros.</h2>
                <button className="button" type="button" onClick={reset}>
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="card-grid">
                {matches.map((match) => (
                  <DevelopmentCard key={match.development.id} development={match.development} units={match.units} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
