import {test,expect} from './fixtures';
test.beforeEach(async ({dialogsPage:p})=>{await p.open();});
test('accept JS Alert',async ({dialogsPage:p})=>{expect(await p.acceptAlert()).toEqual({type:'alert',message:'I am a JS Alert'});await expect(p.result).toHaveText('You successfully clicked an alert');});
test('dismiss JS Confirm',async ({dialogsPage:p})=>{expect((await p.dismissConfirm()).type).toBe('confirm');await expect(p.result).toHaveText('You clicked: Cancel');});
test('accept JS Prompt',async ({dialogsPage:p})=>{expect((await p.acceptPrompt('Тестове значення')).type).toBe('prompt');await expect(p.result).toHaveText('You entered: Тестове значення');});
