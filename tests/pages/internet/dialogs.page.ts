import {type Page,type Dialog} from '@playwright/test';
export class DialogsPage {
 constructor(private p:Page){} get result(){return this.p.locator('#result');} async open(){await this.p.goto('/javascript_alerts');}
 private async handle(name:string,action:(d:Dialog)=>Promise<void>){const pending=this.p.waitForEvent('dialog');const click=this.p.getByRole('button',{name}).click();const d=await pending;const snap={type:d.type(),message:d.message()};await action(d);await click;return snap;}
 async acceptAlert(){return this.handle('Click for JS Alert',d=>d.accept());} async dismissConfirm(){return this.handle('Click for JS Confirm',d=>d.dismiss());} async acceptPrompt(text:string){return this.handle('Click for JS Prompt',d=>d.accept(text));}
}
