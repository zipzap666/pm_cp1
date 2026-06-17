import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { formatPrice } from "../src/formatPrice.js";

describe("formatPrice", () => {
  it("formats integer prices with the default currency", () => {
    assert.equal(formatPrice(120), "120.00 RUB");
  });

  it("keeps exactly two decimal places", () => {
    assert.equal(formatPrice(99.9, "USD"), "99.90 USD");
  });

  it("rounds fractional prices", () => {
    assert.equal(formatPrice(12.345, "EUR"), "12.35 EUR");
  });

  it("throws TypeError for invalid values", () => {
    assert.throws(() => formatPrice(Number.NaN), TypeError);
    assert.throws(() => formatPrice("120"), TypeError);
  });
});
