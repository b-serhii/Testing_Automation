import {test,expect} from './fixtures';
test.beforeEach(async ({tablesPage:p})=>{await p.open();await expect(p.rows).toHaveCount(4);});
test('чотири рядки',async ({tablesPage:p})=>{await expect(p.rows).toHaveCount(4);});
test('Conway має відому пошту та борг',async ({tablesPage:p})=>{await expect(p.emailInRow('Conway')).toHaveText('tconway@earthlink.net');await expect(p.dueInRow('Conway')).toHaveText('$50.00');});
test('сортування за прізвищем',async ({tablesPage:p})=>{await p.sortByLastName();await expect(p.lastNames).toHaveText(['Bach','Conway','Doe','Smith']);});
test('сума боргів — 251.00 USD',async ({tablesPage:p})=>{expect(await p.getTotalDue()).toBeCloseTo(251,2);});
