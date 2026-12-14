// AI-assisted API tests against the student's local quote service.
import { test, expect } from '@playwright/test';
import { createQuoteServer } from '../../src/server.ts';
import cases from '../data/api-cases.json' with { type: 'json' };
import type { AddressInfo } from 'node:net';
for (const c of cases) test(c.name, async ({ request }) => {
  const server = createQuoteServer();
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}${c.url}`;
    const res = await request.fetch(url, { method: c.method, headers: { 'Content-Type': 'application/json' }, data: c.raw ?? c.body });
    expect(res.status()).toBe(c.status);
    expect(await res.json()).toEqual(c.expected);
  } finally { await new Promise<void>((resolve, reject) => server.close(err => err ? reject(err) : resolve())); }
});
