import { describe, expect, it } from 'vitest'
import {
  constructionStage,
  formatAreaRange,
  formatBedroomRange,
  formatBedrooms,
  formatCurrency,
  formatDelivery,
  formatKindList,
  positiveNumberOrNull,
  leadUnit,
  priceFrom,
} from './format.ts'
import type { Unit } from './types.ts'

function money(value: string): string {
  return value.replace(/\s/g, '')
}

const units: Unit[] = [
  { id: 'a', label: 'A', kind: 'apartamento', area: 62, bedrooms: 2, suites: 1, parking: 1, price: 489000, available: 2 },
  { id: 'b', label: 'B', kind: 'cobertura', area: 91, bedrooms: 3, suites: 0, parking: 2, price: 735000, available: 1 },
]

describe('formatters', () => {
  it('formats currency without cents and with cents', () => {
    expect(money(formatCurrency(489000))).toBe('R$489.000')
    expect(money(formatCurrency(3515.33, 2))).toBe('R$3.515,33')
  })

  it('formats delivery dates and rejects impossible months', () => {
    expect(formatDelivery(null)).toBe('Imediata')
    expect(formatDelivery('2028-06')).toBe('jun/2028')
    expect(formatDelivery('2028-13')).toBe('A definir')
    expect(formatDelivery('2028-00')).toBe('A definir')
    expect(formatDelivery('amanhã')).toBe('A definir')
  })

  it('summarizes mixed units', () => {
    expect(formatAreaRange(units)).toBe('62–91 m²')
    expect(formatBedroomRange(units)).toBe('2 a 3 dormitórios')
    expect(formatBedroomRange([units[0]!])).toBe('2 dormitórios')
    expect(formatBedrooms(units[0]!)).toBe('2 dormitórios · 1 suíte')
    expect(formatBedrooms(units[1]!)).toBe('3 dormitórios')
    expect(formatKindList(units)).toBe('Apartamentos e coberturas')
    expect(priceFrom(units)).toBe(489000)
    expect(priceFrom([])).toBeNull()
    expect(leadUnit(units)?.id).toBe('a')
  })

  it('names construction stages from the progress bounds', () => {
    expect(constructionStage(0)).toBe('Fundação')
    expect(constructionStage(24)).toBe('Fundação')
    expect(constructionStage(25)).toBe('Estrutura')
    expect(constructionStage(49)).toBe('Estrutura')
    expect(constructionStage(50)).toBe('Alvenaria e instalações')
    expect(constructionStage(74)).toBe('Alvenaria e instalações')
    expect(constructionStage(75)).toBe('Acabamento')
    expect(constructionStage(99)).toBe('Acabamento')
    expect(constructionStage(100)).toBe('Concluída')
  })

  it('parses positive numbers and rejects the rest', () => {
    expect(positiveNumberOrNull(' 40 ')).toBe(40)
    expect(positiveNumberOrNull('')).toBeNull()
    expect(positiveNumberOrNull('0')).toBeNull()
    expect(positiveNumberOrNull('-5')).toBeNull()
    expect(positiveNumberOrNull('abc')).toBeNull()
  })
})
