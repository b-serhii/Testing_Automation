import {type Page} from '@playwright/test';
export class FormsPage {
 constructor(private p:Page){} get dropdown(){return this.p.locator('#dropdown');} get selected(){return this.dropdown.locator('option:checked');} get boxes(){return this.p.getByRole('checkbox');} get sliderValue(){return this.p.locator('#range');}
 async openDropdown(){await this.p.goto('/dropdown');} async selectOption(){await this.dropdown.selectOption('2');}
 async openCheckboxes(){await this.p.goto('/checkboxes');} async setCheckboxes(){await this.boxes.first().check();await this.boxes.last().uncheck();}
 async openSlider(){await this.p.goto('/horizontal_slider');} async moveSlider(){const s=this.p.getByRole('slider');await s.press('Home');for(let i=0;i<3;i++)await s.press('ArrowRight');}
}
