# Pricing rules

These rules apply to every order total. All amounts are integer cents.

## Shipping
- Orders with a subtotal of 7500 cents ($75.00) or more ship free.
- Below that, shipping is a flat 895 cents ($8.95).
- Free shipping is checked on the subtotal before any discount.

## Discounts
- Discounts are stored in basis points (100 bp = 1%) and apply to the subtotal, not to shipping.
- Round a discount down to the whole cent: Math.floor((subtotalCents * bp) / 10000).
- Staff orders get a staff discount of 1500 bp (15%). The order says so with `staff: true`.
- Staff discounts don't stack with discount codes: when an order has both, apply only the larger one.
