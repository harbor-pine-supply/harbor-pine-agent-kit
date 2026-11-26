# Harbor & Pine Supply: orders service

Order totals for a fictional outdoor-supply store. Made-up data only.

## Commands
- Test: `npm test`
- Full check (tests, hook tests and a decimal check; one-line result): `node scripts/check.mjs`
- Release readiness: `node scripts/release-check.mjs`

## Rules
- All money is integer cents.
- Every change gets a test in test/.
- Don't edit anything in logs/.

## Reference (read only when the task needs it)
- Pricing rules: docs/reference/pricing.md
- Handoff notes: docs/handoffs/ (template: docs/handoffs/TEMPLATE.md)
