import { test } from "node:test";
import assert from "node:assert/strict";
import { subtotalCents, discountCents, orderTotalCents } from "../src/order.js";

const one = (unitCents) => ({ lines: [{ unitCents, qty: 1 }] });

test("subtotal adds every line in cents", () => {
  assert.equal(subtotalCents([{ unitCents: 1299, qty: 2 }, { unitCents: 450, qty: 1 }]), 3048);
});

test("a discount rounds down to the whole cent", () => {
  assert.equal(discountCents(999, 1000), 99);
});

test("shipping is 895 cents below 7500", () => {
  assert.equal(orderTotalCents(one(7499)), 7499 + 895);
});

test("shipping is free at 7500 cents", () => {
  assert.equal(orderTotalCents(one(7500)), 7500);
});
