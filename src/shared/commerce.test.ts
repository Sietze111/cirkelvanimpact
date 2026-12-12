import { describe, expect, it } from 'vitest'
import {
  commerce,
  deliveryMessage,
  formatDate,
  formatPrice,
  isOrderable,
  orderDates,
  totalCents,
  vatBreakdown
} from './commerce'

describe('commerce', () => {
  it('formats the price as euros', () => {
    expect(formatPrice(commerce.priceCents)).toContain('30,00')
    expect(formatPrice(commerce.priceCents)).toContain('€')
  })

  it('splits the gross price into net and VAT at 9%', () => {
    const breakdown = vatBreakdown(3000)
    expect(breakdown.netCents).toBe(2752)
    expect(breakdown.vatCents).toBe(248)
    expect(breakdown.netCents + breakdown.vatCents).toBe(3000)
    expect(breakdown.rate).toBe(9)
  })

  it('calculates the total for a quantity', () => {
    expect(totalCents(1)).toBe(3000)
    expect(totalCents(4)).toBe(12000)
  })

  it('is orderable as a pre-order', () => {
    expect(commerce.stockStatus).toBe('preorder')
    expect(isOrderable()).toBe(true)
    expect(deliveryMessage()).toContain('Pre-order')
    expect(deliveryMessage()).toContain('2 februari 2027')
  })

  it('keeps the three order dates apart and readable', () => {
    expect(formatDate(commerce.preorderOpensAt)).toBe('20 december 2026')
    expect(orderDates().presentation).toBe('1 februari 2027')
    expect(orderDates().shipping).toBe('2 februari 2027')
  })
})
