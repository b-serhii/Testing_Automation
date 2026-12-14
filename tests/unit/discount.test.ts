// AI-assisted; accepted after checking specification and mutation results.
import { test, expect } from 'vitest';
import { calcDiscountRate, type Tier } from '../../src/discount.ts';
import cases from '../../experiments/data/C.json';
for (const c of cases) test(c.name, () => {
  const call = () => calcDiscountRate(c.tier as Tier, c.subtotal, c.promo);
  if (typeof c.expected === 'string') expect(call).toThrow(c.expected);
  else expect(call()).toBeCloseTo(c.expected, 10);
});
