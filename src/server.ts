import { createServer } from 'node:http';
import { calcQuote, type Line } from './quote.ts';
export function createQuoteServer() {
  return createServer(async (req, res) => {
    const send = (status: number, value: unknown) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(value));
    };
    if (req.url !== '/quote' || req.method !== 'POST') return send(404, { error: 'NOT_FOUND' });
    try {
      const chunks: Buffer[] = [];
      for await (const chunk of req) chunks.push(Buffer.from(chunk));
      const input = JSON.parse(Buffer.concat(chunks).toString()) as { lines?: unknown };
      if (!Array.isArray(input?.lines) || !input.lines.every(x => x && typeof x === 'object')) return send(400, { error: 'INVALID_LINE' });
      return send(200, calcQuote(input.lines as Line[]));
    } catch (error) {
      const code = error instanceof Error && ['INVALID_LINE','INVALID_TOTAL'].includes(error.message) ? error.message : 'INVALID_JSON';
      return send(400, { error: code });
    }
  });
}
