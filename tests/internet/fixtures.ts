import {test as base,expect} from '@playwright/test';
import {FormsPage} from '../pages/internet/forms.page';
import {TablesPage} from '../pages/internet/tables.page';
import {DialogsPage} from '../pages/internet/dialogs.page';
import {FilesPage} from '../pages/internet/files.page';
import {TabsPage} from '../pages/internet/tabs.page';
import {DynamicPage} from '../pages/internet/dynamic.page';
import {AddRemovePage} from '../pages/internet/add-remove.page';
type Pages = {formsPage:FormsPage;tablesPage:TablesPage;dialogsPage:DialogsPage;filesPage:FilesPage;tabsPage:TabsPage;dynamicPage:DynamicPage;addRemovePage:AddRemovePage};
export const test=base.extend<Pages>({
  formsPage: async ({page},use)=>{await use(new FormsPage(page));},
  tablesPage: async ({page},use)=>{await use(new TablesPage(page));},
  dialogsPage: async ({page},use)=>{await use(new DialogsPage(page));},
  filesPage: async ({page},use)=>{await use(new FilesPage(page));},
  tabsPage: async ({page},use)=>{await use(new TabsPage(page));},
  dynamicPage: async ({page},use)=>{await use(new DynamicPage(page));},
  addRemovePage: async ({page},use)=>{await use(new AddRemovePage(page));},
});
export {expect};
