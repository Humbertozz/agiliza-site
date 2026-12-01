import type { Unit } from './types.ts'
import { KIND_GROUP_LABEL } from './types.ts'

const currencyCache = new Map<number, Intl.NumberFormat>()

function currencyFormat(fraction: number): Intl.NumberFormat {
  const existing = currencyCache.get(fraction)
  if (existing) return existing
  const format = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: fraction,
    maximumFractionDigits: fraction,
  })
  currencyCache.set(fraction, format)
  return format
}

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

export function formatCurrency(value: number, fraction = 0): string {
  return currencyFormat(fraction).format(value)
}

export function formatDelivery(iso: string | null): string {
  if (!iso) return 'Imediata'
  const match = /^(\d{4})-(\d{2})$/.exec(iso)
  if (!match) return 'A definir'
  const monthIndex = Number(match[2]) - 1
  if (monthIndex < 0 || monthIndex > 11) return 'A definir'
  return `${MONTHS[monthIndex]}/${match[1]}`
}

export function formatCount(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`
}

export function formatAreaRange(units: readonly Unit[]): string {
  if (units.length === 0) return '—'
  const areas = units.map((unit) => unit.area)
  const min = Math.min(...areas)
  const max = Math.max(...areas)
  if (min === max) return `${min} m²`
  return `${min}–${max} m²`
}

export function formatBedroomRange(units: readonly Unit[]): string {
  if (units.length === 0) return '—'
  const bedrooms = units.map((unit) => unit.bedrooms)
  const min = Math.min(...bedrooms)
  const max = Math.max(...bedrooms)
  const noun = max === 1 ? 'dormitório' : 'dormitórios'
  if (min === max) return `${min} ${noun}`
  return `${min} a ${max} ${noun}`
}

export function formatBedrooms(unit: Unit): string {
  const dorms = formatCount(unit.bedrooms, 'dormitório', 'dormitórios')
  if (unit.suites <= 0) return dorms
  return `${dorms} · ${formatCount(unit.suites, 'suíte', 'suítes')}`
}

export function formatKindList(units: readonly Unit[]): string {
  const labels = [...new Set(units.map((unit) => KIND_GROUP_LABEL[unit.kind]))]
  if (labels.length === 0) return '—'
  if (labels.length === 1) return labels[0] ?? '—'
  const [first, ...rest] = labels
  const lowered = rest.map((label) => label.toLocaleLowerCase('pt-BR'))
  const last = lowered.at(-1)
  return `${[first, ...lowered.slice(0, -1)].join(', ')} e ${last}`
}

export function leadUnit(units: readonly Unit[]): Unit | null {
  const first = units[0]
  if (!first) return null
  return units.reduce((lead, unit) => (unit.price < lead.price ? unit : lead), first)
}

export function priceFrom(units: readonly Unit[]): number | null {
  if (units.length === 0) return null
  return units.reduce((min, unit) => Math.min(min, unit.price), units[0]?.price ?? 0)
}

export function availableCount(units: readonly Unit[]): number {
  return units.reduce((sum, unit) => sum + unit.available, 0)
}

export function constructionStage(progress: number): string {
  if (progress < 25) return 'Fundação'
  if (progress < 50) return 'Estrutura'
  if (progress < 75) return 'Alvenaria e instalações'
  if (progress < 100) return 'Acabamento'
  return 'Concluída'
}

export function positiveNumberOrNull(value: string): number | null {
  if (value.trim() === '') return null
  const parsed = Number(value)
  if (!Number.isFinite(parsed) || parsed <= 0) return null
  return parsed
}

export function normalizeText(value: string): string {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}
