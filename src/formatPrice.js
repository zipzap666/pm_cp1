export function formatPrice(value, currency = "RUB") {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("value must be a finite number");
  }

  return `${value.toFixed(2)} ${currency}`;
}
