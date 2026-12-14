import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
 testDir:'./tests', timeout:45000, expect:{timeout:10000}, fullyParallel:true, retries:0,
 reporter: process.env.CI ? [['blob'],['list']] : [['html',{open:'never'}],['list']],
 snapshotPathTemplate:'{testDir}/snapshots/{projectName}/{arg}{ext}',
 use:{testIdAttribute:'data-test',trace:'retain-on-failure',screenshot:'only-on-failure',video:'retain-on-failure'},
 projects:[
  {name:'setup',testMatch:/auth\.setup\.ts/,fullyParallel:false,workers:1,use:{...devices['Desktop Chrome'],baseURL:'https://www.saucedemo.com'}},
  {name:'chromium',testMatch:/ui\/.*\.spec\.ts/,dependencies:['setup'],use:{...devices['Desktop Chrome'],viewport:{width:1280,height:900},baseURL:'https://www.saucedemo.com',storageState:'.auth/standard.json'}},
  {name:'api',testMatch:/api\/.*\.spec\.ts/},
 ],
});
