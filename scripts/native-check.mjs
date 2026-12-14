import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import {calcDiscountRate} from '../src/discount.ts';
import {calcQuote} from '../src/quote.ts';
import {createQuoteServer} from '../src/server.ts';
const mode=process.env.CASES ?? 'C';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
if(mode==='api'){
 for(const c of read('../tests/data/api-cases.json')) test(c.name,async()=>{
  const server=createQuoteServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));
  try {const res=await fetch(`http://127.0.0.1:${server.address().port}${c.url}`,{method:c.method,headers:{'content-type':'application/json'},body:c.raw??(c.body===undefined?undefined:JSON.stringify(c.body))});assert.equal(res.status,c.status);assert.deepEqual(await res.json(),c.expected);}finally{await new Promise(r=>server.close(r));}
 });
} else {
 for(const c of read(`../experiments/data/${mode}.json`)) test(c.name,()=>{
  const call=()=>mode.startsWith('quote')?calcQuote(c.lines):calcDiscountRate(c.tier,c.subtotal,c.promo);
  if(typeof c.expected==='string') assert.throws(call,new RegExp(c.expected));
  else if(typeof c.expected==='number') assert.ok(Math.abs(call()-c.expected)<1e-10,`actual ${call()}, expected ${c.expected}`);
  else assert.deepEqual(call(),c.expected);
 });
}
