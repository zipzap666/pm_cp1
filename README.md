# Price formatter

[![Tests](https://github.com/zipzap666/pm_cp1/actions/workflows/tests.yml/badge.svg?branch=source)](https://github.com/zipzap666/pm_cp1/actions/workflows/tests.yml)

## Задание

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

## Проверка

```bash
npm test
```
