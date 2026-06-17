import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { convertCurrency } from "../src/convertCurrency.js";

const rates = {
  RUB: 1,
  USD: 90,
  EUR: 100,
};

describe("convertCurrency", () => {
  it("converts from the base currency", () => {
    assert.equal(convertCurrency(900, "RUB", "USD", rates), 10);
  });

  it("converts to the base currency", () => {
    assert.equal(convertCurrency(10, "USD", "RUB", rates), 900);
  });

  it("converts between two non-base currencies and rounds the result", () => {
    assert.equal(convertCurrency(50, "EUR", "USD", rates), 55.56);
  });

  it("returns the rounded amount when currencies are the same", () => {
    assert.equal(convertCurrency(12.345, "USD", "USD", rates), 12.35);
  });

  it("throws TypeError for invalid amounts", () => {
    assert.throws(() => convertCurrency(Number.NaN, "RUB", "USD", rates), TypeError);
    assert.throws(() => convertCurrency("900", "RUB", "USD", rates), TypeError);
  });

  it("throws Error when a currency rate is missing", () => {
    assert.throws(() => convertCurrency(900, "RUB", "GBP", rates), Error);
  });
});
