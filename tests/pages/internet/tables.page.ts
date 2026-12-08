import {type Page} from '@playwright/test';
export class TablesPage {
 constructor(private p:Page){} get table(){return this.p.locator('#table1');} get rows(){return this.table.locator('tbody tr');} get lastNames(){return this.rows.locator('td:first-child');}
 async open(){await this.p.goto('/tables');} rowBySurname(s:string){return this.rows.filter({hasText:s});} emailInRow(s:string){return this.rowBySurname(s).locator('td:nth-child(3)');} dueInRow(s:string){return this.rowBySurname(s).locator('td:nth-child(4)');}
 async sortByLastName(){await this.table.locator('thead th').first().click();} async getLastNames(){return this.lastNames.allTextContents();} async getTotalDue(){return (await this.rows.locator('td:nth-child(4)').allTextContents()).map(v=>Number(v.replace('$',''))).reduce((a,b)=>a+b,0);}
}
