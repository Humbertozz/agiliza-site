/** Illustrative annual rate for the prototype calculator. Not a commercial offer. */
export const ILLUSTRATIVE_ANNUAL_RATE = 0.1049

/**
 * PRICE installment for a financed principal.
 * Returns 0 when there is nothing to finance or the term is invalid.
 */
export function estimateInstallment(principal: number, years: number, annualRate: number): number {
  if (principal <= 0 || years <= 0 || annualRate <= 0) return 0
  const monthly = (1 + annualRate) ** (1 / 12) - 1
  const periods = Math.round(years * 12)
  if (periods <= 0) return 0
  const growth = (1 + monthly) ** periods
  return (principal * monthly * growth) / (growth - 1)
}
