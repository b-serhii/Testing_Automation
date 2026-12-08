import {test,expect} from './fixtures';
test('динамічний елемент з’являється без паузи',async ({dynamicPage:p})=>{await p.open();await p.startLoading();await expect(p.finish).toBeVisible({timeout:15000});await expect(p.finish).toHaveText('Hello World!');await expect(p.loading).toBeHidden();});
