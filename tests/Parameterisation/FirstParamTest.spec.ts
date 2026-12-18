import {test, expect} from "@playwright/test"


// WAY-1 repeating multiple times with multiple item using array and for of loop
const searchproducts :string[] = ['laptop', 'Gift Card', 'monitor', 'smartphone']

for(const item of searchproducts) {
test(`First Param Test search of ${item}`, async ({page}) =>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("#small-searchterms").fill(item);
    await page.locator("input[value='Search']").click();
    await expect.soft(page.locator("h2 a").first()).toContainText(item, {ignoreCase :true});
})
}

//WAY-2 using for each loop paramterization concept

searchproducts.forEach((item) =>{

    test(`paramter using for each loop ${item}`, async ({page}) =>{
        await page.goto("https://demowebshop.tricentis.com/")
        await page.locator("#small-searchterms").fill(item);
        await page.locator("input[value='Search']").click();
        await expect.soft(page.locator("h2 a").first()).toContainText(item, {ignoreCase :true});
    })

})

// group all the paramterised test cases in single test using describe block and running from describe block

test.describe("param tests", async () =>{

    searchproducts.forEach((item) =>{

    test(`paramter using for each loop ${item}`, async ({page}) =>{
        await page.goto("https://demowebshop.tricentis.com/")
        await page.locator("#small-searchterms").fill(item);
        await page.locator("input[value='Search']").click();
        await expect.soft(page.locator("h2 a").first()).toContainText(item, {ignoreCase :true});

    })

})

})
