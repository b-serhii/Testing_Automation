import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const vitest=process.argv.includes('--vitest');const dir='results';mkdirSync(dir,{recursive:true});
const log=[];
function run(mode,label,expectFailure=null){
 const testFile=mode==='quote-final'?'tests/unit/quote.test.ts':`experiments/${mode}.test.ts`;
 const args=vitest?['vitest','run',testFile,'--reporter=verbose']:['--experimental-strip-types','--disable-warning=ExperimentalWarning','--test','scripts/native-check.mjs'];
 const r=spawnSync(vitest?'npx':process.execPath,args,{encoding:'utf8',env:{...process.env,CASES:mode},maxBuffer:4*1024*1024});
 if(r.error||r.status===null)throw new Error(`Runner failed: ${r.error||r.signal}`);
 const output=r.stdout+'\n'+r.stderr;
 // A launch failure is not a killed mutant: require a real test summary.
 if(vitest?!/Tests\s+.*(?:passed|failed)/.test(output):!/# tests \d+/.test(output))throw new Error('Missing test summary: '+output.slice(-1500));
 const item={label,mode,exit:r.status};log.push(item);writeFileSync(`${dir}/${label}.txt`,output);console.log(label,`exit=${r.status}`);
 if(expectFailure!==null)assert.equal(r.status!==0,expectFailure,`${label}: unexpected result`);
 return item;
}
function modified(file,old,next,fn){const orig=readFileSync(file,'utf8');assert.equal(orig.split(old).length,2,old);try{writeFileSync(file,orig.replace(old,next));return fn();}finally{writeFileSync(file,orig);}}
const d='src/discount.ts',q='src/quote.ts';
modified(d,'subtotal >= 2000','subtotal > 2000',()=>{run('A','oracle-A',false);run('B','oracle-B',true);run('C','oracle-C',true);});
run('C','discount-correct',false);
for(const [i,old,next] of [[1,'subtotal >= 2000','subtotal > 2000'],[2,'rate + promo, 0.25','rate + promo, 0.3'],[3,'gold: 0.1','gold: 0.01'],[4,"if (promo < 0) throw new Error('INVALID_PROMO');",'// mutation: missing validation'],[5,'rate + promo, 0.25','rate, 0.25']])modified(d,old,next,()=>run('C',`discount-m${i}`,true));
run('C','discount-restored',false);
run('quote-initial','quote-initial-correct',false);
const mutations=[[1,'subtotalCents * 8 + 50','subtotalCents * 9 + 50'],[2,'x.priceCents * x.quantity','x.priceCents'],[3,'subtotalCents * 8 + 50','subtotalCents * 8']];
for(const [i,old,next] of mutations)modified(q,old,next,()=>run('quote-initial',`quote-before-m${i}`,i!==3));
run('quote-final','quote-final-correct',false);
for(const [i,old,next] of mutations)modified(q,old,next,()=>run('quote-final',`quote-after-m${i}`,true));
run('quote-final','quote-restored',false);
if(!vitest)run('api','api-http',false);
writeFileSync(`${dir}/summary-${vitest?'vitest':'node'}.json`,JSON.stringify(log,null,2));
