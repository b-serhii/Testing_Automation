// AI-assisted; own training API extension, not the Swag Labs backend.
export interface Line { priceCents: number; quantity: number }
export interface Quote { subtotalCents: number; taxCents: number; totalCents: number }
// Independent local specification: 8% tax, half-up to whole cents.
export function calcQuote(lines: Line[]): Quote {
  if (!lines.every(x => Number.isSafeInteger(x.priceCents) && x.priceCents >= 0 && Number.isSafeInteger(x.quantity) && x.quantity > 0)) {
    throw new Error('INVALID_LINE');
  }
  const subtotalCents = lines.reduce((sum, x) => sum + x.priceCents * x.quantity, 0);
  if (!Number.isSafeInteger(subtotalCents) || subtotalCents > 1_000_000_000) throw new Error('INVALID_TOTAL');
  const taxCents = Math.floor((subtotalCents * 8 + 50) / 100);
  return { subtotalCents, taxCents, totalCents: subtotalCents + taxCents };
}
