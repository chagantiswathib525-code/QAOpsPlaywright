import {test, expect} from "@playwright/test";
import fs from 'fs';

test("File Download Demo", async ({page}) =>{
    
    await page.goto("https://sdetqa.vercel.app/autoplay");
    
    //donwload event handling using page 
    const [download] = await Promise.all(
    [
    page.waitForEvent('download'),
    page.getByRole('button', {name : ' Download File'}).click()
    ]
)
    expect(download.suggestedFilename()).toContain('sample.txt');

    await download.saveAs('Download/sample.txt');

    const fileexists = fs.existsSync('Download/sample.txt');
    expect(fileexists).toBeTruthy();

     if(fileexists){
        fs.unlinkSync('Download/sample.txt');
    } 


    
})