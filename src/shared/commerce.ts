export type StockStatus = 'preorder' | 'in_stock' | 'backorder' | 'out_of_stock'

/**
 * All commercial constants live here and are shared by the frontend and the
 * serverless checkout function. Change these values and redeploy.
 *
 * December 2026: the book is sold as a pre-order. The presentation is on
 * 1 February 2027; shipping is expected to start the day after. Keep the three
 * dates visible and separate so nobody mistakes a pre-order for a delivered
 * book.
 */
export const commerce = {
  priceCents: 3000,
  vatRate: 9,
  currency: 'EUR',
  shippingIncluded: true,
  shippingScope: 'Nederland',
  stockStatus: 'preorder' as StockStatus,
  preorderOpensAt: '2026-12-20',
  presentationDate: '2027-02-01',
  expectedShippingDate: '2027-02-02',
  deliveryText: 'Pre-order.',
  backorderText:
    'Tijdelijk in nabestelling — we laten je vooraf weten wanneer het boek aankomt.',
  outOfStockText:
    'Tijdelijk uitverkocht. Mail Iepe voor de verwachte leverdatum.',
  orderEnabled: true,
  maxQuantity: 10,
  invoiceAvailable: true
}

export const stockLabels: Record<StockStatus, string> = {
  preorder: 'Pre-order',
  in_stock: 'Op voorraad',
  backorder: 'Nabestelling',
  out_of_stock: 'Uitverkocht'
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: commerce.currency
  }).format(cents / 100)
}

/** Format a date-only value such as `2027-02-01` as `1 februari 2027`. */
export function formatDate(value: string): string {
  return new Intl.DateTimeFormat('nl-NL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(`${value}T12:00:00`))
}

/** The three dates we always keep apart in copy, checkout and e-mail. */
export function orderDates() {
  return {
    presentation: formatDate(commerce.presentationDate),
    shipping: formatDate(commerce.expectedShippingDate),
    preorderOpens: formatDate(commerce.preorderOpensAt)
  }
}

export function vatBreakdown(grossCents: number, rate = commerce.vatRate) {
  const netCents = Math.round(grossCents / (1 + rate / 100))
  return {
    netCents,
    vatCents: grossCents - netCents,
    grossCents,
    rate
  }
}

export function totalCents(quantity: number): number {
  return commerce.priceCents * quantity
}

export function isOrderable(): boolean {
  return commerce.orderEnabled && commerce.stockStatus !== 'out_of_stock'
}

export function deliveryMessage(): string {
  if (commerce.stockStatus === 'preorder') {
    return `Pre-order — verwachte verzending vanaf ${formatDate(
      commerce.expectedShippingDate
    )}.`
  }
  if (commerce.stockStatus === 'backorder') return commerce.backorderText
  if (commerce.stockStatus === 'out_of_stock') return commerce.outOfStockText
  return commerce.deliveryText
}
