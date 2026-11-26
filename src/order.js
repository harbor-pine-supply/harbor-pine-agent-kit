// Order totals for Harbor & Pine Supply (fictional). All money is integer cents.

export const FREE_SHIPPING_THRESHOLD_CENTS = 7500;
export const FLAT_SHIPPING_CENTS = 895;

export function subtotalCents(lines) {
  return lines.reduce((sum, line) => sum + line.unitCents * line.qty, 0);
}

// A discount in basis points (100 bp = 1%), rounded down to the whole cent.
export function discountCents(subtotal, bp) {
  return Math.floor((subtotal * bp) / 10000);
}

export function shippingCents(subtotal) {
  return subtotal >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : FLAT_SHIPPING_CENTS;
}

export function orderTotalCents(order) {
  const subtotal = subtotalCents(order.lines);
  const discount = discountCents(subtotal, order.discountBp ?? 0);
  // TODO: staff discount (docs/reference/pricing.md)
  return subtotal - discount + shippingCents(subtotal);
}
