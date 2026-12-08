import {type Page,type BrowserContext} from '@playwright/test';
export class NewWindowPage {constructor(readonly page:Page){} get heading(){return this.page.getByRole('heading',{name:'New Window'});} async close(){await this.page.close();}}
export class TabsPage {constructor(private p:Page){} get sourceHeading(){return this.p.getByRole('heading',{name:'Opening a new window'});} get editor(){return this.p.frameLocator('#mce_0_ifr').locator('#tinymce');}
 async openWindows(){await this.p.goto('/windows');} async openNewTab(c:BrowserContext){const pending=c.waitForEvent('page');await this.p.getByRole('link',{name:'Click Here'}).click();return new NewWindowPage(await pending);}
 async openEditor(){await this.p.goto('/iframe');} async replaceEditorText(text:string){await this.editor.fill(text);}
}
