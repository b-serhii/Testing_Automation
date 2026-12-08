import {spawnSync} from 'node:child_process';
import {mkdirSync,writeFileSync} from 'node:fs';
import {performance} from 'node:perf_hooks';
mkdirSync('measurements',{recursive:true});
const args=['run','--rm','--ipc=host','-e','PW_BROWSER=chromium','-v',`${process.cwd()}/playwright-report:/app/playwright-report`,'-v',`${process.cwd()}/test-results:/app/test-results`,'-v',`${process.cwd()}/allure-results:/app/allure-results`,'shop-tests'];
const results=[];
for(const [label,cmd,a] of [['local','npx',['playwright','test','--workers=2','--retries=1']],['build','docker',['build','-t','shop-tests','.']],['docker','docker',args]]){
 const start=performance.now();const r=spawnSync(cmd,a,{stdio:'inherit',env:{...process.env,CI:'true',PW_BROWSER:'chromium'}});const seconds=((performance.now()-start)/1000).toFixed(2);results.push({label,seconds,status:r.status,error:r.error?.message});console.log(label,seconds,r.status);writeFileSync('measurements/local-docker.json',JSON.stringify(results,null,2));if(r.status!==0){process.exitCode=1;break;}
}
