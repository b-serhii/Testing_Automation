// AI-assisted; reviewed. Round-up case added after surviving mutant.
import { test, expect } from 'vitest';
import { calcQuote } from '../../src/quote.ts';
import cases from '../../experiments/data/quote-final.json';
for (const c of cases) test(c.name, () => {
  if (typeof c.expected === 'string') expect(() => calcQuote(c.lines)).toThrow(c.expected);
  else expect(calcQuote(c.lines)).toEqual(c.expected);
});
