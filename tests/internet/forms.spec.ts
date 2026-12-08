import {test,expect} from './fixtures';
test('вибір Option 2',async ({formsPage:p})=>{await p.openDropdown();await p.selectOption();await expect(p.dropdown).toHaveValue('2');await expect(p.selected).toHaveText('Option 2');});
test('прапорці мають заданий стан',async ({formsPage:p})=>{await p.openCheckboxes();await expect(p.boxes).toHaveCount(2);await p.setCheckboxes();await expect(p.boxes.first()).toBeChecked();await expect(p.boxes.last()).not.toBeChecked();});
test('повзунок керується клавіатурою',async ({formsPage:p})=>{await p.openSlider();await p.moveSlider();await expect(p.sliderValue).toHaveText('1.5');});
