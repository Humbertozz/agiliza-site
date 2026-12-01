import { describe, expect, it } from 'vitest'
import { developments } from './developments.ts'

describe('portfolio data', () => {
  it('keeps unique identities and coherent work status', () => {
    const slugs = developments.map((item) => item.slug)
    const ids = developments.map((item) => item.id)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(new Set(ids).size).toBe(ids.length)

    for (const item of developments) {
      expect(item.units.length).toBeGreaterThan(0)
      expect(item.summary.length).toBeGreaterThan(10)
      const unitIds = item.units.map((unit) => unit.id)
      expect(new Set(unitIds).size).toBe(unitIds.length)
      for (const unit of item.units) {
        expect(unit.price).toBeGreaterThan(0)
        expect(unit.area).toBeGreaterThan(0)
        expect(unit.available).toBeGreaterThan(0)
      }
      if (item.status === 'obras') {
        expect(item.progress).not.toBeNull()
      } else {
        expect(item.progress).toBeNull()
      }
    }
  })
})
