export const KINDS = ['apartamento', 'casa', 'cobertura', 'studio'] as const
export type TypologyKind = (typeof KINDS)[number]

export const STATUSES = ['lancamento', 'obras', 'pronto'] as const
export type Status = (typeof STATUSES)[number]

export const SORTS = ['destaque', 'menor-preco', 'maior-preco', 'entrega', 'nome'] as const
export type SortKey = (typeof SORTS)[number]

export const KIND_LABEL: Record<TypologyKind, string> = {
  apartamento: 'Apartamento',
  casa: 'Casa',
  cobertura: 'Cobertura',
  studio: 'Studio',
}

export const KIND_GROUP_LABEL: Record<TypologyKind, string> = {
  apartamento: 'Apartamentos',
  casa: 'Casas',
  cobertura: 'Coberturas',
  studio: 'Studios',
}

export const STATUS_LABEL: Record<Status, string> = {
  lancamento: 'Lançamento',
  obras: 'Em obras',
  pronto: 'Pronto para morar',
}

export const SORT_LABEL: Record<SortKey, string> = {
  destaque: 'Destaque',
  'menor-preco': 'Menor preço',
  'maior-preco': 'Maior preço',
  entrega: 'Entrega mais próxima',
  nome: 'Nome',
}

export interface Unit {
  id: string
  label: string
  kind: TypologyKind
  area: number
  bedrooms: number
  suites: number
  parking: number
  price: number
  available: number
}

export interface Development {
  id: string
  slug: string
  code: string
  name: string
  status: Status
  city: string
  neighborhood: string
  address: string
  delivery: string | null
  progress: number | null
  featured: boolean
  summary: string
  description: readonly string[]
  amenities: readonly string[]
  memorial: readonly string[]
  units: readonly Unit[]
}

export function isKind(value: string): value is TypologyKind {
  return (KINDS as readonly string[]).includes(value)
}

export function isStatus(value: string): value is Status {
  return (STATUSES as readonly string[]).includes(value)
}

export function isSort(value: string): value is SortKey {
  return (SORTS as readonly string[]).includes(value)
}
