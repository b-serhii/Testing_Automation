import {type Page} from '@playwright/test';
export class DynamicPage {constructor(private p:Page){} get finish(){return this.p.locator('#finish');} get loading(){return this.p.locator('#loading');} async open(){await this.p.goto('/dynamic_loading/2');} async startLoading(){await this.p.getByRole('button',{name:'Start'}).click();}}
