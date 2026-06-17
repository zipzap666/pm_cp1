export function convertCurrency(amount, fromCurrency, toCurrency, rates) {
  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    throw new TypeError("amount must be a finite number");
  }

  if (fromCurrency === toCurrency) {
    return Number(amount.toFixed(2));
  }

  const fromRate = rates?.[fromCurrency];
  const toRate = rates?.[toCurrency];

  if (typeof fromRate !== "number" || typeof toRate !== "number") {
    throw new Error("currency rate is missing");
  }

  const result = (amount * fromRate) / toRate;
  return Number(result.toFixed(2));
}
