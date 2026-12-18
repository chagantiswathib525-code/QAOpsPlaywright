import {test, expect, Locator} from "@playwright/test";

test.describe("Drop Down Assignment", () =>{

    test.beforeEach(async ({page}) =>{
        await page.goto("https://www.bstackdemo.com/");
       
    })

    test.afterEach(async ({page}) =>{
        await page.close();
    })


    test("Application URL page loaded successfully", async ({page}) =>{
        await expect(page).toHaveURL("https://www.bstackdemo.com/")
        await expect(page).toHaveTitle("StackDemo");

    })

    test("Order By dropdown interaction", async ({page})=>{

        const select_dropdown = page.locator(".sort>select");
        await expect(select_dropdown).toBeVisible();
        await expect(select_dropdown).toBeEnabled();

        console.log(await select_dropdown.allTextContents());
        await select_dropdown.selectOption({label : 'Lowest to highest'});
    })

    test("print product names and product prices", async ({page})=> {

            const loc :Locator =  page.locator(".shelf-item__title");
            await expect(loc).toHaveCount(25);

            const loc1 : Locator = page.locator(".val");
            await expect(loc1).toHaveCount(25);

            expect(loc1.count()).toEqual(loc.count());

            const all_option_productsname: string[] = await loc.allTextContents();
            const all_option_productprice : string[] = await loc1.allTextContents();

            for(let i =0; i<await loc.count(); i++){

                console.log(`product name : ${all_option_productsname[i]} and product price : ${all_option_productprice[i]}`);

            }
            
        })

test("print lowest price product", async ({page})=>{

       const select_dropdown :Locator = page.locator(".sort>select");
       await select_dropdown.selectOption({value : 'lowestprice'});
       await page.waitForTimeout(5000);

       // lowest product name
       const product_title = page.locator(".shelf-item__title");
       const first_prod = await product_title.nth(0).textContent();
       console.log(first_prod);

       //lowest product price 

       const product_price = page.locator(".val");
       const last_prod_price = await product_price.first().textContent();
       console.log(last_prod_price);
    
})

test("Print the Highest Priced Product", async ({page}) =>{

    const select_dropdown :Locator = page.locator(".sort>select");
    await select_dropdown.selectOption({value : 'lowestprice'});
    await page.waitForTimeout(5000);

    // highest product name
       const product_title = page.locator(".shelf-item__title");
       const first_prod = await product_title.last().textContent();
       console.log(first_prod);

       //highest product price 

       const product_price = page.locator(".val");
       const last_prod_price = await product_price.last().textContent();
       console.log(last_prod_price);


})




})