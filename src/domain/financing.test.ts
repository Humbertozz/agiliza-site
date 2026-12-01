import { describe, expect, it } from 'vitest'
import { ILLUSTRATIVE_ANNUAL_RATE, estimateInstallment } from './financing.ts'

describe('estimateInstallment', () => {
  it('matches the PRICE installment for the illustrative rate', () => {
    const installment = estimateInstallment(400000, 30, ILLUSTRATIVE_ANNUAL_RATE)
    expect(installment).toBeCloseTo(3515.33, 2)
  })

  it('returns zero when there is nothing to finance', () => {
    expect(estimateInstallment(0, 30, ILLUSTRATIVE_ANNUAL_RATE)).toBe(0)
    expect(estimateInstallment(400000, 0, ILLUSTRATIVE_ANNUAL_RATE)).toBe(0)
    expect(estimateInstallment(400000, 30, 0)).toBe(0)
    expect(estimateInstallment(-1, 30, ILLUSTRATIVE_ANNUAL_RATE)).toBe(0)
  })
})
