import {type Page} from '@playwright/test';
import {resolve} from 'node:path';
export class FilesPage {
 constructor(private p:Page){} get uploadedFile(){return this.p.locator('#uploaded-files');} get fileLink(){return this.p.getByRole('link',{name:'some-file.txt',exact:true});}
 async uploadSample(){await this.p.goto('/upload');await this.p.locator('#file-upload').setInputFiles(resolve('tests/files/upload-sample.txt'));await this.p.locator('#file-submit').click();}
 async openDownload(){await this.p.goto('/download');} async downloadFile(){const pending=this.p.waitForEvent('download');await this.fileLink.click();return pending;}
}
