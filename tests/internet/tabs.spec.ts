import {test,expect} from './fixtures';
test('посилання відкриває нову вкладку',async ({tabsPage:p,context})=>{await p.openWindows();const next=await p.openNewTab(context);try{await expect(next.heading).toHaveText('New Window');await expect(p.sourceHeading).toHaveText('Opening a new window');}finally{await next.close();}});
test('редактор iframe приймає текст',async ({tabsPage:p})=>{await p.openEditor();await expect(p.editor).toBeVisible();await p.replaceEditorText('Текст, уведений автотестом');await expect(p.editor).toContainText('Текст, уведений автотестом');});
