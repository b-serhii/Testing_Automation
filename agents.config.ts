import {defineConfig} from '@playwright/test';
export default defineConfig({testDir: './agents/faults', use:{baseURL:'https://www.saucedemo.com',testIdAttribute:'data-test',trace:'on'}, reporter:[['html',{open:'never'}],['list']]});
