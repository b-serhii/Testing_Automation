// AI-generated answer B; literal expected values from the saved case list.
import { test, expect } from 'vitest';
import { calcDiscountRate, type Tier } from '../src/discount.ts';
import cases from './data/B.json';
for (const c of cases) {
  test(c.name, () => {
    const call = () => calcDiscountRate(c.tier as Tier, c.subtotal, c.promo);
    if (typeof c.expected === 'string') expect(call).toThrow(c.expected);
    else expect(call()).toBeCloseTo(c.expected, 10);
  });
}
