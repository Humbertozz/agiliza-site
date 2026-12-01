import { describe, expect, it } from 'vitest'
import {
  activeFilterCount,
  catalogQueryFromParams,
  chipsForQuery,
  emptyCatalogQuery,
  hasActiveFilters,
  paramsFromCatalogQuery,
  relatedDevelopments,
  searchCatalog,
  spotlight,
  type CatalogQuery,
} from './catalog.ts'
import type { Development, Unit } from './types.ts'

function unit(partial: Partial<Unit> & Pick<Unit, 'id' | 'kind' | 'price'>): Unit {
  return {
    label: partial.id,
    area: 70,
    bedrooms: 2,
    suites: 1,
    parking: 1,
    available: 1,
    ...partial,
  }
}

function dev(partial: Partial<Development> & Pick<Development, 'id' | 'slug' | 'name'>): Development {
  return {
    code: partial.id.toUpperCase(),
    status: 'lancamento',
    city: 'Aracaju',
    neighborhood: 'Centro',
    address: 'Rua 1',
    delivery: '2028-01',
    progress: null,
    featured: false,
    summary: 'Resumo do produto',
    description: ['Texto'],
    amenities: [],
    memorial: [],
    units: [unit({ id: `${partial.id}-u`, kind: 'apartamento', price: 500000 })],
    ...partial,
  }
}

const orla = dev({
  id: 'orla',
  slug: 'orla',
  name: 'Orla',
  featured: true,
  status: 'obras',
  city: 'Aracaju',
  neighborhood: '13 de Julho',
  delivery: '2026-12',
  summary: 'Vista para o rio',
  units: [
    unit({ id: 'a', kind: 'apartamento', area: 98, bedrooms: 3, price: 980000 }),
    unit({ id: 'c', kind: 'cobertura', area: 180, bedrooms: 4, price: 2100000 }),
  ],
})

const casas = dev({
  id: 'casas',
  slug: 'casas',
  name: 'Casas',
  status: 'pronto',
  city: 'Barra dos Coqueiros',
  neighborhood: 'Centro',
  delivery: null,
  featured: true,
  units: [unit({ id: 'h', kind: 'casa', area: 140, bedrooms: 3, price: 800000 })],
})

const vila = dev({
  id: 'vila',
  slug: 'vila',
  name: 'Vila',
  status: 'obras',
  city: 'Nossa Senhora do Socorro',
  neighborhood: 'Marcos Freire',
  delivery: '2026-08',
  units: [unit({ id: 'v', kind: 'apartamento', area: 48, bedrooms: 2, price: 265000 })],
})

const studio = dev({
  id: 'studio',
  slug: 'studio',
  name: 'Studio Centro',
  status: 'pronto',
  city: 'Aracaju',
  neighborhood: 'Centro',
  delivery: null,
  units: [unit({ id: 's', kind: 'studio', area: 28, bedrooms: 1, price: 289000 })],
})

const portfolio = [orla, casas, vila, studio]

function query(partial: Partial<CatalogQuery> = {}): CatalogQuery {
  return { ...emptyCatalogQuery(), ...partial }
}

describe('searchCatalog', () => {
  it('orders featured developments first, then by price', () => {
    const result = searchCatalog(portfolio, emptyCatalogQuery()).map((item) => item.development.slug)
    expect(result).toEqual(['casas', 'orla', 'vila', 'studio'])
  })

  it('does not mutate the source list or its units', () => {
    const source = [orla, casas]
    const snapshot = source.map((item) => item.slug)
    const units = orla.units
    searchCatalog(source, query({ kinds: ['cobertura'] }))
    expect(source.map((item) => item.slug)).toEqual(snapshot)
    expect(orla.units).toBe(units)
    expect(orla.units).toHaveLength(2)
  })

  it('matches text without accents and keeps unmatched searches empty', () => {
    expect(searchCatalog(portfolio, query({ text: 'julho' })).map((item) => item.development.id)).toEqual(['orla'])
    expect(searchCatalog(portfolio, query({ text: 'nossa senhora' }))).toHaveLength(1)
    expect(searchCatalog(portfolio, query({ text: 'acácias' }))).toHaveLength(0)
  })

  it('filters by status, city and typology, narrowing units', () => {
    expect(searchCatalog(portfolio, query({ statuses: ['pronto'] })).map((item) => item.development.id)).toEqual([
      'casas',
      'studio',
    ])
    expect(
      searchCatalog(portfolio, query({ cities: ['barra dos coqueiros'] })).map((item) => item.development.id),
    ).toEqual(['casas'])

    const coberturas = searchCatalog(portfolio, query({ kinds: ['cobertura'] }))
    expect(coberturas).toHaveLength(1)
    expect(coberturas[0]?.units.map((unitItem) => unitItem.id)).toEqual(['c'])
  })

  it('applies bedrooms, price and area together', () => {
    const result = searchCatalog(
      portfolio,
      query({ minBedrooms: 4, maxPrice: 300000, minArea: 100 }),
    )
    expect(result).toHaveLength(0)

    const large = searchCatalog(portfolio, query({ minArea: 100 }))
    expect(large.map((item) => item.development.id).sort()).toEqual(['casas', 'orla'])
    expect(large.find((item) => item.development.id === 'orla')?.units.map((unitItem) => unitItem.id)).toEqual(['c'])
  })

  it('sorts by price and by delivery, with immediate delivery first', () => {
    expect(searchCatalog(portfolio, query({ sort: 'menor-preco' })).map((item) => item.development.id)).toEqual([
      'vila',
      'studio',
      'casas',
      'orla',
    ])
    expect(searchCatalog(portfolio, query({ sort: 'entrega' })).map((item) => item.development.id)).toEqual([
      'casas',
      'studio',
      'vila',
      'orla',
    ])
  })
})

describe('catalog query params', () => {
  it('round-trips a populated query', () => {
    const original = query({
      text: 'orla',
      kinds: ['apartamento', 'cobertura'],
      statuses: ['obras'],
      cities: ['Nossa Senhora do Socorro'],
      minBedrooms: 3,
      minPrice: 400000,
      maxPrice: 900000,
      minArea: 70,
      sort: 'menor-preco',
    })
    expect(catalogQueryFromParams(paramsFromCatalogQuery(original))).toEqual(original)
  })

  it('drops unknown filters and non-positive numbers', () => {
    const params = new URLSearchParams(
      'tipo=foo,apartamento,apartamento&ordem=banana&dorms=0&preco-min=-10&status=obras',
    )
    expect(catalogQueryFromParams(params)).toEqual(
      query({ kinds: ['apartamento'], statuses: ['obras'] }),
    )
  })

  it('writes an empty query as an empty search string', () => {
    expect(paramsFromCatalogQuery(emptyCatalogQuery()).toString()).toBe('')
  })
})

describe('filter chips', () => {
  it('removes only the chosen kind and reports the active count', () => {
    const current = query({ kinds: ['apartamento', 'casa'], cities: ['Aracaju'], sort: 'nome' })
    const chips = chipsForQuery(current)
    const apartment = chips.find((chip) => chip.id === 'kind-apartamento')
    expect(apartment?.label).toBe('Apartamentos')
    expect(apartment?.next.kinds).toEqual(['casa'])
    expect(apartment?.next.cities).toEqual(['Aracaju'])
    expect(activeFilterCount(current)).toBe(3)
    expect(hasActiveFilters(current)).toBe(true)
    expect(hasActiveFilters(emptyCatalogQuery())).toBe(false)
  })
})

describe('portfolio relations', () => {
  it('picks the featured work in progress as the spotlight and keeps the same city nearby', () => {
    expect(spotlight(portfolio)?.id).toBe('orla')
    expect(relatedDevelopments(portfolio, orla).map((item) => item.id)).toEqual(['studio', 'casas', 'vila'])
    expect(spotlight([])).toBeNull()
  })
})
