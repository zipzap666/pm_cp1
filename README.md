# Currency utils

[![Tests](https://github.com/zipzap666/pm_cp1/actions/workflows/tests.yml/badge.svg?branch=source)](https://github.com/zipzap666/pm_cp1/actions/workflows/tests.yml)

## Задание 1. Форматирование цены

Реализуйте функцию `formatPrice(value, currency = "RUB")` в файле `src/formatPrice.js`.

Функция должна:

- принимать число `value`;
- принимать необязательный код валюты `currency`;
- округлять цену до двух знаков после запятой;
- возвращать строку в формате `<amount> <currency>`, например `120.00 RUB`;
- выбрасывать `TypeError`, если `value` не является конечным числом.

## Примеры

```js
formatPrice(120); // "120.00 RUB"
formatPrice(99.9, "USD"); // "99.90 USD"
formatPrice(12.345, "EUR"); // "12.35 EUR"
```

## Задание 2. Конвертация валют

Реализуйте функцию `convertCurrency(amount, fromCurrency, toCurrency, rates)` в файле `src/convertCurrency.js`.

Функция должна:

- принимать число `amount`;
- принимать код исходной валюты `fromCurrency`;
- принимать код целевой валюты `toCurrency`;
- принимать объект `rates`, где ключ - код валюты, значение - курс валюты относительно базовой валюты;
- возвращать сконвертированную сумму, округленную до двух знаков после запятой;
- возвращать исходную сумму, если валюты совпадают;
- выбрасывать `TypeError`, если `amount` не является конечным числом;
- выбрасывать `Error`, если курс одной из валют отсутствует.

## Примеры

```js
const rates = {
  RUB: 1,
  USD: 90,
  EUR: 100,
};

convertCurrency(900, "RUB", "USD", rates); // 10
convertCurrency(10, "USD", "RUB", rates); // 900
convertCurrency(50, "EUR", "USD", rates); // 55.56
```

## Проверка

```bash
npm test
```
