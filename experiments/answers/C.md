# Запит C — відповідь ChatGPT

**Походження:** згенеровано в поточній розмові як контрольований приклад для відповідного формату запиту; не окрема незалежна розмова. Асистент бачить методичку, тому результат не є сліпим експериментом.

## Запит

Напиши тести Vitest для цієї функції.
basic – 0, silver – 0.05, gold – 0.1; +0.05 для subtotal від 2000 включно; promo додається; результат не більше 0.25; від’ємний promo – виняток INVALID_PROMO.
Спершу склади таблицю тест-кейсів з очікуваними значеннями, обов’язково межі 1999/2000/2001 і 0.24/0.25/0.30. Код поки не пиши.

```ts
export type Tier = 'basic' | 'silver' | 'gold';
const TIER: Record<Tier, number> = { basic: 0, silver: 0.05, gold: 0.1 };
export function calcDiscountRate(tier: Tier, subtotal: number, promo = 0): number {
  if (promo < 0) throw new Error('INVALID_PROMO');
  let rate = TIER[tier];
  if (subtotal > 2000) rate += 0.05;
  return Math.min(rate + promo, 0.25);
}

```

## Відповідь асистента

Таблиця нижче є незалежним оракулом. Для межі суми використано basic, для межі ставки — gold із promo. Перевірено вручну: 0.1 + 0.14 = 0.24; 0.1 + 0.15 = 0.25; 0.1 + 0.20 = 0.30, яке обмежено до 0.25.

| Тест | Tier | Subtotal | Promo | Очікування |
|---|---|---:|---:|---|
| basic base | basic | 100 | 0 | 0 |
| silver base | silver | 100 | 0 | 0.05 |
| gold base | gold | 100 | 0 | 0.1 |
| 1999 | basic | 1999 | 0 | 0 |
| 2000 | basic | 2000 | 0 | 0.05 |
| 2001 | basic | 2001 | 0 | 0.05 |
| sum 0.24 | gold | 100 | 0.14 | 0.24 |
| sum 0.25 | gold | 100 | 0.15 | 0.25 |
| sum 0.30 | gold | 100 | 0.2 | 0.25 |
| promo only | basic | 100 | 0.02 | 0.02 |
| negative promo | basic | 100 | -0.01 | INVALID_PROMO |

Після перевірки таблиці: «Тепер напиши код за цією таблицею».

Код нижче запускається з відповідним JSON, у якому збережено всі наведені константи.

```ts
// AI-generated answer C; literal expected values from the saved case list.
import { test, expect } from 'vitest';
import { calcDiscountRate, type Tier } from '../src/discount.ts';
import cases from './data/C.json';
for (const c of cases) {
  test(c.name, () => {
    const call = () => calcDiscountRate(c.tier as Tier, c.subtotal, c.promo);
    if (typeof c.expected === 'string') expect(call).toThrow(c.expected);
    else expect(call()).toBeCloseTo(c.expected, 10);
  });
}

```
