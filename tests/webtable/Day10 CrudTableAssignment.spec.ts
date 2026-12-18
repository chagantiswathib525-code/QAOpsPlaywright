import {test, expect, Locator} from "@playwright/test";

test("CRUD table", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/autoplay");

    //Web Table with CRUD section is displayed.

    await expect(page.getByText("Web Table with CRUD")).toBeVisible();

    // The table is visible with the headers #, Name, Role, Action.

    console.log(await page.locator("table[id='dynamicTable'] th").allInnerTexts());

    // Name, Role, Add, + Dynamic, and Search fields are visible and enabled.

    await expect(page.getByPlaceholder("Name")).toBeVisible();
    await expect(page.getByPlaceholder("Name")).toBeEnabled();

    await expect(page.getByPlaceholder("Role")).toBeVisible();
    await expect(page.getByPlaceholder("Role")).toBeEnabled();

    await expect(page.getByRole("button", {name : ' Add '})).toBeVisible();
    await expect(page.getByRole("button", {name : ' Add '})).toBeEnabled();

    await expect(page.getByRole("button", {name : ' + Dynamic '})).toBeVisible();
    await expect(page.getByRole("button", {name : ' + Dynamic '})).toBeEnabled();

    //The table contains two records: Alice and Bob.

    console.log(await page.locator("#dynamicTable tbody tr td").allInnerTexts());
    expect(await page.locator("#dynamicTable tbody tr").count()).toBe(2);
    

    //A new row for Sam Tester with role QA Lead is added to the table.

     await page.getByPlaceholder("Name").fill("Sam Tester");
     await page.getByPlaceholder("Role").fill("QA Lead");
     await page.getByRole("button", {name : ' Add '}).click();
     await page.waitForTimeout(3000);
     const val = page.locator("#dynamicTable tbody tr")
     console.log(await page.locator("#dynamicTable tbody tr").last().innerText());

     //Verify the total number of rows.
     expect(await val.count()).toBe(3);

     //Search for Alice in the search box

     const searchbox =  page.getByPlaceholder("Search table...");
     await searchbox.fill("Alice");
     await page.waitForTimeout(3000);
     expect(await page.locator('#dynamicTable tbody tr', {hasText : 'Alice'}).count()).toBe(1);
     console.log(await page.locator('#dynamicTable tbody tr', {hasText : 'Alice'}).allInnerTexts());
     expect(await page.locator('#dynamicTable tbody tr:visible').count()).toBe(1);

})