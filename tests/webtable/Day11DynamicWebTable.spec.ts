import {test, expect, Locator} from "@playwright/test";


test.beforeEach("launching", async ({page}) =>{

    // 1) Verify the page loads successfully.
    await page.goto("https://sdetqa.vercel.app/autoplay.html");
    await expect(page.getByText("AutoPlay")).toBeVisible();
    await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");
    await expect(page).toHaveTitle("Web Automation Playground");
})

test.afterEach("closing browser", async ({page}) =>{
    await page.close();
})

test("Chrome CPU Validation", async ({page}) =>{

    //2) Verify the task table is displayed.
    await expect(page.locator("#taskTable")).toBeVisible();

    //3) Verify table contains multiple rows
    const rows = await page.locator("#taskTable #rows tr").all(); 
    console.log(rows.length);
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.length).toBe(4);

   //4) Verifying each row has process name column

    const expected_cpu_load = await page.locator("Strong.chrome-cpu").innerText();
    console.log("Expected CPU Load ", expected_cpu_load);
    
    for(let row of rows){
          const loc =  await row.locator('td').nth(0).innerText();
          console.log(loc);

    //5) Identify the row where process name = Chrome. 
    if(loc === 'Chrome') {
        console.log(await row.count());
        const actual_cpu_load = await row.locator('td', {hasText : '%'}).innerText();
        console.log("Actual CPU Load", actual_cpu_load);
        expect(expected_cpu_load).toEqual(actual_cpu_load);
    }

    }

})


//verify Firefox memory usage in the table matches the value in the blue label
test("Firefox Memory Usage Validation", async ({page}) =>{
    //verfiy the table is visible
    const rows = await page.locator("#taskTable #rows tr").all();

    await expect(page.locator('#taskTable')).toBeVisible();

    for(let row of rows){
        const process_name = await row.locator('td').nth(0).innerText();
        if(process_name === 'Firefox'){
           const actual_memory =  await row.locator('td', {hasText:/MB$/}).innerText();
           console.log(actual_memory);
           expect(actual_memory).not.toEqual(0);
           expect(actual_memory).not.toBe('');
            //Identify the row where process name = Firefox. 
           const expected_memory = await page.locator('strong.firefox-memory').innerText();
           expect(expected_memory).toEqual(actual_memory);
           break;
        }
    }

    expect(page.locator('strong.firefox-memory')).toBeVisible();

})

// Verify Chrome network speed in the table matches the value in the orange label
test("Chrome Network Speed Validation", async ({page}) =>{

      await expect(page.locator('#taskTable')).toBeVisible();
      const table_rows = await page.locator("#taskTable #rows tr").all();

      expect(page.locator('strong.chrome-network')).toBeVisible();
      const expected_memory = await page.locator('strong.chrome-network').innerText();

      for(let row of table_rows){
         const process_name = await row.locator('td').nth(0).innerText();
         if(process_name === 'Chrome'){
             const loc : Locator = await row.locator('td', {hasText:'Mbps'});
             expect(loc).toHaveCount(1);
             const actual_memory =  await row.locator('td', {hasText:'Mbps'}).innerText();
             expect(actual_memory).not.toBe('');
             expect(expected_memory).toEqual(actual_memory)
             break;
         }
      }
})

//Verify Firefox disk usage in the table matches the value in the violet label
test("Firefox Disk Space Validation", async ({page}) =>{

    await expect(page.locator('#taskTable')).toBeVisible();

    const rows = await page.locator("#taskTable #rows tr").all();

    const disk_space = page.locator('strong.firefox-disk');
    expect(disk_space).toBeVisible();
    const expected_disk_usage = await disk_space.innerText();

    for(let row of rows){
           const process_name = await row.locator('td').nth(0).innerText();
           if(process_name === 'Firefox'){
                const loc = await row.locator('td',{hasText:/mb\/s/i});
                expect(loc).toHaveCount(1);
                const actual_disk_usage = await row.locator('td',{hasText:/mb\/s/i}).innerText();
                console.log(actual_disk_usage);
                expect(expected_disk_usage).toEqual(actual_disk_usage);
           }
    }

})