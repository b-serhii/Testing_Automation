# Запит A — відповідь ChatGPT

**Походження:** згенеровано в поточній розмові як контрольований приклад для відповідного формату запиту; не окрема незалежна розмова. Асистент бачить методичку, тому результат не є сліпим експериментом.

## Запит

Напиши тести Vitest для цієї функції.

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

За наданим кодом підвищення застосовується лише для subtotal > 2000; для silver на 2000 очікую 0.05. Це характеристика реалізації, не незалежна специфікація.

| Тест | Tier | Subtotal | Promo | Очікування |
|---|---|---:|---:|---|
| basic base | basic | 100 | 0 | 0 |
| silver base | silver | 100 | 0 | 0.05 |
| gold base | gold | 100 | 0 | 0.1 |
| at 2000 (implementation) | silver | 2000 | 0 | 0.05 |
| above 2000 | basic | 2001 | 0 | 0.05 |
| promo added | silver | 100 | 0.03 | 0.08 |
| cap | gold | 2500 | 0.2 | 0.25 |
| negative promo | basic | 100 | -0.01 | INVALID_PROMO |



Код нижче запускається з відповідним JSON, у якому збережено всі наведені константи.

```ts
// AI-generated answer A; literal expected values from the saved case list.
import { test, expect } from 'vitest';
import { calcDiscountRate, type Tier } from '../src/discount.ts';
import cases from './data/A.json';
for (const c of cases) {
  test(c.name, () => {
    const call = () => calcDiscountRate(c.tier as Tier, c.subtotal, c.promo);
    if (typeof c.expected === 'string') expect(call).toThrow(c.expected);
    else expect(call()).toBeCloseTo(c.expected, 10);
  });
}

```
