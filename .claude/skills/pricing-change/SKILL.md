---
name: pricing-change
description: Use when changing how an order total is calculated, such as prices, discounts, shipping or rounding. Says where the rules live, the cents rule, the tests to add and the check to run.
---

# Pricing change

1. Read docs/reference/pricing.md first. In your reply, quote the rule you applied.
2. All money is integer cents. No floating-point amounts, toFixed or parseFloat in src/.
3. Add tests on both sides of every threshold you touch (for example 7499 and 7500 cents), and one for each rule that can conflict with another.
4. Run `node scripts/check.mjs` and report its one-line result.
5. If the rules don't cover a case, stop and ask. Don't guess.
