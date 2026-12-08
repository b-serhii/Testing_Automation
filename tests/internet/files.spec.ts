import {test,expect} from './fixtures';
import {existsSync,statSync} from 'node:fs';
test('upload тестового файлу',async ({filesPage:p})=>{await p.uploadSample();await expect(p.uploadedFile).toHaveText('upload-sample.txt');});
test('скачування файлу та його перевірка',async ({filesPage:p},info)=>{await p.openDownload();await expect(p.fileLink).toBeVisible();const d=await p.downloadFile();expect(d.suggestedFilename()).toBe('some-file.txt');const output=info.outputPath(d.suggestedFilename());await d.saveAs(output);expect(existsSync(output)).toBe(true);expect(statSync(output).size).toBeGreaterThan(0);});
