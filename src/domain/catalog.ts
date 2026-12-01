import { formatCurrency, normalizeText, priceFrom } from './format.ts'
import {
  isKind,
  isSort,
  isStatus,
  KIND_GROUP_LABEL,
  STATUS_LABEL,
  type Development,
  type SortKey,
  type TypologyKind,
  type Unit,
} from './types.ts'

export interface CatalogQuery {
  text: string
  kinds: TypologyKind[]
  statuses: Development['status'][]
  cities: string[]
  minBedrooms: number | null
  minPrice: number | null
  maxPrice: number | null
  minArea: number | null
  sort: SortKey
}

export interface CatalogMatch {
  development: Development
  units: Unit[]
}

export interface FilterChip {
  id: string
  label: string
  next: CatalogQuery
}

export function emptyCatalogQuery(): CatalogQuery {
  return {
    text: '',
    kinds: [],
    statuses: [],
    cities: [],
    minBedrooms: null,
    minPrice: null,
    maxPrice: null,
    minArea: null,
    sort: 'destaque',
  }
}

function unitMatches(unit: Unit, query: CatalogQuery): boolean {
  if (query.kinds.length > 0 && !query.kinds.includes(unit.kind)) return false
  if (query.minBedrooms !== null && unit.bedrooms < query.minBedrooms) return false
  if (query.minPrice !== null && unit.price < query.minPrice) return false
  if (query.maxPrice !== null && unit.price > query.maxPrice) return false
  if (query.minArea !== null && unit.area < query.minArea) return false
  return true
}

function hasUnitConstraint(query: CatalogQuery): boolean {
  return (
    query.kinds.length > 0 ||
    query.minBedrooms !== null ||
    query.minPrice !== null ||
    query.maxPrice !== null ||
    query.minArea !== null
  )
}

function deliveryRank(development: Development): string {
  return development.delivery ?? '0000-00'
}

function compareMatches(a: CatalogMatch, b: CatalogMatch, sort: SortKey): number {
  const byName = a.development.name.localeCompare(b.development.name, 'pt-BR')
  if (sort === 'nome') return byName
  if (sort === 'entrega') {
    return deliveryRank(a.development).localeCompare(deliveryRank(b.development)) || byName
  }
  if (sort === 'menor-preco' || sort === 'maior-preco') {
    const direction = sort === 'menor-preco' ? 1 : -1
    const delta = ((priceFrom(a.units) ?? 0) - (priceFrom(b.units) ?? 0)) * direction
    return delta || byName
  }
  const featured = Number(b.development.featured) - Number(a.development.featured)
  if (featured !== 0) return featured
  return ((priceFrom(a.units) ?? 0) - (priceFrom(b.units) ?? 0)) || byName
}

export function searchCatalog(
  items: readonly Development[],
  query: CatalogQuery,
): CatalogMatch[] {
  const text = normalizeText(query.text)
  const cities = query.cities.map((city) => normalizeText(city))
  const constrained = hasUnitConstraint(query)
  const matches: CatalogMatch[] = []

  for (const development of items) {
    if (query.statuses.length > 0 && !query.statuses.includes(development.status)) continue
    if (cities.length > 0 && !cities.includes(normalizeText(development.city))) continue
    if (text) {
      const haystack = normalizeText(
        [development.name, development.neighborhood, development.city, development.summary, development.code].join(' '),
      )
      if (!haystack.includes(text)) continue
    }
    const units = development.units.filter((unit) => unitMatches(unit, query))
    if (constrained && units.length === 0) continue
    matches.push({
      development,
      units: constrained ? units : [...development.units],
    })
  }

  return [...matches].sort((a, b) => compareMatches(a, b, query.sort))
}

function readList(params: URLSearchParams, key: string): string[] {
  const raw = params.get(key)
  if (!raw) return []
  return [...new Set(raw.split(',').map((part) => part.trim()).filter(Boolean))]
}

function readPositive(params: URLSearchParams, key: string): number | null {
  const raw = params.get(key)
  if (raw === null || raw.trim() === '') return null
  const value = Number(raw)
  if (!Number.isFinite(value) || value <= 0) return null
  return value
}

export function catalogQueryFromParams(params: URLSearchParams): CatalogQuery {
  const sortValue = params.get('ordem') ?? ''
  return {
    text: params.get('q') ?? '',
    kinds: readList(params, 'tipo').filter(isKind),
    statuses: readList(params, 'status').filter(isStatus),
    cities: readList(params, 'cidade'),
    minBedrooms: readPositive(params, 'dorms'),
    minPrice: readPositive(params, 'preco-min'),
    maxPrice: readPositive(params, 'preco-max'),
    minArea: readPositive(params, 'area'),
    sort: isSort(sortValue) ? sortValue : 'destaque',
  }
}

export function paramsFromCatalogQuery(query: CatalogQuery): URLSearchParams {
  const params = new URLSearchParams()
  if (query.text) params.set('q', query.text)
  if (query.kinds.length > 0) params.set('tipo', query.kinds.join(','))
  if (query.statuses.length > 0) params.set('status', query.statuses.join(','))
  if (query.cities.length > 0) params.set('cidade', query.cities.join(','))
  if (query.minBedrooms) params.set('dorms', String(query.minBedrooms))
  if (query.minPrice) params.set('preco-min', String(query.minPrice))
  if (query.maxPrice) params.set('preco-max', String(query.maxPrice))
  if (query.minArea) params.set('area', String(query.minArea))
  if (query.sort !== 'destaque') params.set('ordem', query.sort)
  return params
}

export function hasActiveFilters(query: CatalogQuery): boolean {
  return (
    query.text.trim() !== '' ||
    query.kinds.length > 0 ||
    query.statuses.length > 0 ||
    query.cities.length > 0 ||
    query.minBedrooms !== null ||
    query.minPrice !== null ||
    query.maxPrice !== null ||
    query.minArea !== null ||
    query.sort !== 'destaque'
  )
}

export function activeFilterCount(query: CatalogQuery): number {
  return (
    (query.text.trim() ? 1 : 0) +
    query.kinds.length +
    query.statuses.length +
    query.cities.length +
    (query.minBedrooms !== null ? 1 : 0) +
    (query.minPrice !== null ? 1 : 0) +
    (query.maxPrice !== null ? 1 : 0) +
    (query.minArea !== null ? 1 : 0)
  )
}

export function chipsForQuery(query: CatalogQuery): FilterChip[] {
  const chips: FilterChip[] = []
  const text = query.text.trim()
  if (text) chips.push({ id: 'text', label: `Busca: ${text}`, next: { ...query, text: '' } })
  for (const kind of query.kinds) {
    chips.push({
      id: `kind-${kind}`,
      label: KIND_GROUP_LABEL[kind],
      next: { ...query, kinds: query.kinds.filter((item) => item !== kind) },
    })
  }
  for (const status of query.statuses) {
    chips.push({
      id: `status-${status}`,
      label: STATUS_LABEL[status],
      next: { ...query, statuses: query.statuses.filter((item) => item !== status) },
    })
  }
  for (const city of query.cities) {
    chips.push({
      id: `city-${city}`,
      label: city,
      next: { ...query, cities: query.cities.filter((item) => item !== city) },
    })
  }
  if (query.minBedrooms !== null) {
    chips.push({
      id: 'dorms',
      label: `${query.minBedrooms}+ dormitórios`,
      next: { ...query, minBedrooms: null },
    })
  }
  if (query.minPrice !== null) {
    chips.push({
      id: 'preco-min',
      label: `A partir de ${formatCurrency(query.minPrice)}`,
      next: { ...query, minPrice: null },
    })
  }
  if (query.maxPrice !== null) {
    chips.push({
      id: 'preco-max',
      label: `Até ${formatCurrency(query.maxPrice)}`,
      next: { ...query, maxPrice: null },
    })
  }
  if (query.minArea !== null) {
    chips.push({ id: 'area', label: `${query.minArea} m² ou mais`, next: { ...query, minArea: null } })
  }
  return chips
}

export function uniqueCities(items: readonly Development[]): string[] {
  return [...new Set(items.map((item) => item.city))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}

export function countByStatus(items: readonly Development[], status: Development['status']): number {
  return items.filter((item) => item.status === status).length
}

export function countByKind(items: readonly Development[], kind: TypologyKind): number {
  return items.filter((item) => item.units.some((unit) => unit.kind === kind)).length
}

export function availableHomes(items: readonly Development[]): number {
  return items.reduce(
    (sum, item) => sum + item.units.reduce((inner, unit) => inner + unit.available, 0),
    0,
  )
}

export function spotlight(items: readonly Development[]): Development | null {
  return (
    items.find((item) => item.featured && item.status === 'obras') ??
    items.find((item) => item.featured) ??
    items[0] ??
    null
  )
}

export function relatedDevelopments(
  items: readonly Development[],
  current: Development,
  limit = 3,
): Development[] {
  const others = items.filter((item) => item.id !== current.id)
  const sameCity = others.filter((item) => item.city === current.city)
  const elsewhere = others.filter((item) => item.city !== current.city)
  return [...sameCity, ...elsewhere].slice(0, limit)
}
