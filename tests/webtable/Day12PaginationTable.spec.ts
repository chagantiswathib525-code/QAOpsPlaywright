import {test, expect, Locator} from "@playwright/test";
import fs from 'fs';

test("Pagination Table Practice", async ({page}) =>{

    const filepath = './tests/webtable/tabledata.txt';

    if(fs.existsSync (filepath)){
        fs.unlinkSync(filepath);
    }

    // 1) Validating page load
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    await expect(page).toHaveTitle("Zero configuration");

    //2) Validating table visibility
    await expect(page.locator("#example")).toBeVisible();

    // 3) next button 
    const next_button : Locator = page.locator("button[aria-label='Next']");
    await expect(next_button).toBeVisible();

    let pageCount = 1;
    let isRowsInTableAvailable = true;
    const all_rows = page.locator('#example tbody tr');

    //looping in data in pagination table

    while(isRowsInTableAvailable){
        
        await all_rows.first().waitFor({state : 'visible'});
        const table_rows = await all_rows.all();
        console.log("No of rows in table", table_rows.length);
        //validating the table is not empty
        await expect(table_rows.length).toBeGreaterThan(0);
        const pge_count = `---welcome to page ${pageCount}----`;
        console.log(pge_count);
        

        console.log("Table page no : ", pageCount);
        let each_cellvalue;
        for(let row of table_rows)
        {
            const cell_values = await row.locator('td').allInnerTexts();
            each_cellvalue = (cell_values).join(', ') + '\n';
            console.log(each_cellvalue);
            fs.appendFileSync(filepath,each_cellvalue);
        }

      
        if(await next_button.isEnabled() && await next_button.isVisible()){
            await next_button.click();
            pageCount ++;
            await page.waitForTimeout(3000);
        }
        else{
            console.log("Table end reached");
            isRowsInTableAvailable = false;
        }

    }



})