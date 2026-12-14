import {test,expect} from 'vitest';
import {calcQuote} from '../src/quote.ts';
import cases from './data/quote-initial.json';
for(const c of cases) test(c.name,()=>{
 if(typeof c.expected==='string')expect(()=>calcQuote(c.lines)).toThrow(c.expected);
 else expect(calcQuote(c.lines)).toEqual(c.expected);
});
