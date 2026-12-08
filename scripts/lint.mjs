import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
const files = [];
function walk(dir) { for (const e of fs.readdirSync(dir,{withFileTypes:true})) {const p=path.join(dir,e.name); if(e.isDirectory()) walk(p); else if(p.endsWith('.ts')) files.push(p);}}
walk('tests'); files.push('playwright.config.ts');
const errors=[];
for(const f of files){const s=fs.readFileSync(f,'utf8');const ast=ts.createSourceFile(f,s,ts.ScriptTarget.ES2022,true);
 for(const d of ast.parseDiagnostics) errors.push(`${f}: ${ts.flattenDiagnosticMessageText(d.messageText,' ')}`);
 if(/\btest\s*\.\s*only\s*\(/.test(s)) errors.push(`${f}: test.only forbidden`);
 if(f.endsWith('.spec.ts') && /\.(locator|getByRole|getByTestId|getByText|getByPlaceholder|frameLocator)\s*\(/.test(s)) errors.push(`${f}: locator in spec`);
 if(/tests[\\/](pages|components)[\\/]/.test(f)&& /\bexpect\s*\(/.test(s)) errors.push(`${f}: assertion inside POM`);
 if(/\.waitForTimeout\s*\(/.test(s)) errors.push(`${f}: fixed sleep`);
}
const p=JSON.parse(fs.readFileSync('package.json','utf8'));const l=JSON.parse(fs.readFileSync('package-lock.json','utf8'));
const version=p.devDependencies['@playwright/test'];
for(const f of ['Dockerfile','.github/workflows/tests.yml']) if(!fs.readFileSync(f,'utf8').includes(`mcr.microsoft.com/playwright:v${version}-noble`))errors.push(`${f}: mismatched Playwright`);
for(const [name,v] of Object.entries(p.devDependencies)) if(l.packages[`node_modules/${name}`]?.version!==v)errors.push(`Lock mismatch: ${name}`);
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`OK: ${files.length} TS files; architecture, forbidden patterns, dependency versions`);
