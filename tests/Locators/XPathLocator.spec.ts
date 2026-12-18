import {test, expect, Locator} from "@playwright/test"

/*test.beforeEach("", async ({page}) =>{
    await page.goto("https://demowebshop.tricentis.com/");
})

test.afterEach("", async ({page}) => {
    await page.close();
}) */

test("Demo of Xpath abosulte and relative Locators", async ({page}) =>{
    // absolute xpath 
    await expect(page.locator('//html/body/div[4]/div[1]/div[1]/div[1]/a/img')).toBeVisible();

    //relative xpath
    await expect(page.locator("//img[@alt='Tricentis Demo Web Shop']")).toBeVisible();

})

// xpath with contains 
test("Demo of Xpath Contains Method", async ({page}) =>{

    const loc : Locator = page.locator("//h2//a[contains(@href,'computer')]");
    console.log(await loc.count());
    expect(await loc.count()).toBeGreaterThan(3);
    console.log(await loc.first().textContent());
    console.log(await loc.last().textContent());
    console.log(await loc.nth(1).textContent());
    console.log(await loc.allTextContents());

    await loc.nth(1).click();
})

//xpath with starts-with()

test("Demo on xpath start with function", async ({page}) =>{

    const products:Locator = page.locator("//h2//a[starts-with(@href,'/build')]")
    expect(await products.count()).toBeGreaterThan(0);
    expect(await products.count()).toBe(3);

})

//xpath using inner text() method

test("Demo using text method", async ({page}) =>{

    const loc:Locator = page.locator("//a[text()='Register']")
    await loc.click();

})

//xpath with last()/index/postion() function

test("xpath with last function", async ({page}) =>{

    //const loc = await page.locator("//div[@class='column my-account']//li[position()=5]").textContent(); //position
    const loc = await page.locator("//div[@class='column my-account']//li[5]").textContent(); //index
    //const loc = await page.locator("//div[@class='column my-account']//li[last()]").textContent(); //using last() function
     expect(loc).toBe("Wishlist"); //toBe() compares strings and numbers

})

//Xpath Axes 1) self

test("xpath axes self demo", async ({page}) =>{

    //self axis = select the element with self axes tag , without self tag also we can identify the element
    //const loc :Locator = page.locator("//table[@id='customers']//tbody//tr[2]//td[3]//self::td");
    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    const loc1 : Locator = page.locator("//td[text()='Germany']//self::td");
    await expect(loc1).toBeVisible();
    await expect(loc1).toHaveText("Germany");

})

//locate the parent element using axes method

test("xpath axes parent axes tag", async ({page}) =>{

    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    const loc :Locator = page.locator("//td[text()='Germany']//parent::tr");
    console.log(await loc.textContent());
    await expect(loc).toContainText("Alfreds Futterkiste Maria Anders Germany");

})

//child

test("xpath axes child axes tag", async ({page}) =>{

    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    const loc :Locator = page.locator("//table[@id='customers']//tr[3]//child::td");
    await expect(loc).toHaveCount(3);

})

// get ancestor table for germany cell

test("xpath ancestor axes tag", async ({page}) =>{

    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    const loc :Locator = page.locator("//td[text()='Germany']//ancestor::table");
    await expect(loc).toHaveAttribute('id','customers') //to validate attribute and value

})

//get all td descendant elements under the table 

test("xpath descendant axes tag", async ({page}) =>{

await page.goto("https://www.w3schools.com/html/html_tables.asp");
const loc:Locator=page.locator("//table[@id='customers']//descendant::td");
await expect(loc).toHaveCount(18);

})

// following get the next td after the germany

test("Next td after Germany", async ({page}) =>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    const loc:Locator = page.locator("//table[@id ='customers']//td[text()='Germany']//following::td[1]");
    console.log(await loc.textContent());
})

//following-sibling after the germany

test("Following sibling after Germany", async ({page}) =>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    const loc:Locator = page.locator("//table[@id ='customers']//td[text()='Germany']//following-sibling::td");
    await expect(loc).toHaveCount(0);

})

//preceding after germany

test("test on preceding", async ({page}) =>{

   await page.goto("https://www.w3schools.com/html/html_tables.asp");
   await expect(page.locator("//table[@id ='customers']//td[text()='Germany']//preceding::td[1]")).toHaveText("Maria Anders");
   await expect(page.locator("//table[@id ='customers']//td[text()='Germany']//preceding::td[1]")).toHaveCount(1);
})

//preceding-sibling after germany

test("test on preceding-sibling after germany", async ({page}) =>{

    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    const loc :Locator = page.locator("//table[@id='customers']//td[text()='Germany']//preceding-sibling::td");

    await expect(loc.first()).toHaveText('Alfreds Futterkiste');
    await expect(loc.last()).toHaveText('Maria Anders');
    await expect(loc.nth(1)).toHaveText('Maria Anders');
    await expect(loc.nth(0)).toHaveText('Alfreds Futterkiste');

})