import {test, expect, Locator} from "@playwright/test";

//Verify "Add to cart" for Product 2

//test suite
test.describe("My Filter Concept Assignment", () => { 

//BeforeHook
test.beforeEach(async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/filters_practice.html");

})

//Afterhook
test.afterEach(async ({page}) =>{
    await page.close();
}) 


// 1) Verify "Add to cart" for Product 2

test.only('Verify "Add to cart" for Product 2', async ({page})=>{

    const add2cart:Locator = page.getByRole('listitem')
                                .filter({hasText:'Product 2'})
                                .getByRole('button', {name:'Add to cart'});

    await expect(add2cart).toBeVisible();
    await add2cart.click();
    
})
// 2)Count items not having "Out of stock" -- check with CSS again

test("Count items Out Of Stock", async ({page}) =>{

    const countOOS:Locator = page.locator("//div[@class='card'][2]").getByRole('listitem')
        .filter({hasNotText : 'Out of stock'});

  expect(countOOS).toHaveCount(3);
  const noofElements = await countOOS.count();
  console.log(noofElements);
})

// 3) Find items with "In stock

test('Find items with "In stock"', async ({page}) => {

    const countOOS:Locator =  page.locator('.card').nth(1).getByRole('listitem')
                                .filter({hasText : 'In stock'});

  expect(countOOS).toHaveCount(3);
  const noofElements = await countOOS.count();
  console.log(noofElements);

})

// 4) Find items with "Out of stock"

test('Find items with "Out of stock" ', async ({page}) =>{

    const OOS:Locator = page.locator('.card').nth(1).getByRole('listitem')
                    .filter({hasText : 'Out of stock'});

    await expect(OOS).toHaveCount(2);
    console.log("no of OOS elements", await OOS.count());
    
})

//5) Verify elements using data-testid

test("Verify elements using data-testid", async ({page}) =>{

    const apple:Locator = page.getByTestId('apple');
    const banana:Locator = page.getByTestId('banana');
    const orange:Locator = page.getByTestId('orange');

    await expect(apple).toContainText('apple');
    await expect(banana).toContainText('banana');
    await expect(orange).toContainText('orange');

    console.log("fruits are...", await apple.innerText(),await banana.innerText(), await orange.innerText());

})

//6) Count all elements with test ids

test("count of elements using test id", async ({page}) =>{

    //const countOfelements:Locator = page.locator("div.card>ul.fruit-list>li");
    const countOfelements:Locator = page.locator('[data-testid]');
    await expect(countOfelements).toHaveCount(5);
    console.log(await countOfelements.first().innerText());
    console.log(await countOfelements.last().innerText());
    console.log(await countOfelements.nth(3).innerText());
})

//7) Find "Say goodbye" button for John

test("Find 'Say goodbye' button for John", async ({page}) =>{

    const gdbyebtn:Locator = page.getByRole('listitem')
        .filter({hasText : 'John'}).getByRole('button', {name: 'Say goodbye'});
    
    await expect(gdbyebtn).toBeVisible();
    await gdbyebtn.click();
    await expect(gdbyebtn).toHaveText('Say goodbye');
})


// 8) Find "Say hello" button for Mary

test("Find 'Say hello' button for Mary" , async ({page}) =>{

   const loc:Locator =  page.getByRole('listitem').filter({hasText : 'Mary'}).
                        getByRole('button', {name : 'Say hello'});

    await expect(loc).toHaveText('Say hello');

})

//9) Count "Say hello" buttons for John

test("Count 'Say hello' buttons for John", async ({page}) =>{

   const loc =  page.getByRole('listitem').filter({hasText: 'John'}).getByRole('button', {name : 'Say hello'});
   await expect(loc).toHaveCount(1);
   console.log(await loc.count());
})

//10 Count "Say goodbye" buttons for Mary

test("Count 'Say goodbye' buttons for Mary", async ({page}) =>{

    const loc = page.getByRole('listitem').filter({hasText : 'Mary'}).getByRole('button', {name : 'Say goodbye'});
    await expect(loc).toHaveCount(1);
   console.log(await loc.count());
})

// 11 Count all buttons for John

test("Count all buttons for John", async ({page}) =>{

    const loc:Locator = page.getByRole('listitem').filter({hasText : 'John'}).getByRole('button');
    await expect(loc).toHaveCount(2);
    console.log(await loc.count());

})

//12 Find "Subscribe" buttons using multiple conditions

test("multiple conditions", async ({page}) =>{

    const loc:Locator = page.getByRole('button').and(page.getByTitle('Subscribe', {exact : true}));
    console.log(await loc.count());
    await expect(loc).toHaveCount(2);
   
})

// 13) Find "Unsubscribe" button

test("Find 'Unsubscribe button'", async ({page}) =>{

    expect(page.getByTitle('Unsubscribe', {exact:true})).toBeVisible();
    await page.getByTitle('Unsubscribe', {exact:true}).click();

})

// 14 Find "details" buttons for done tasks

test("Find 'details' buttons for done task", async ({page}) =>{

    await expect(page.getByRole('listitem').filter({hasText : 'done'})
    .getByRole('button', {name : 'details'})).toHaveCount(2);
    console.log(await page.getByRole('listitem').filter({hasText : 'done'})
    .getByRole('button', {name : 'details'}).count());

})


//15 Find "details" button for pending tasks

test("Find 'details' button for pending tasks", async ({page}) =>{

   await expect(page.getByRole('listitem').filter({hasText : 'pending'})).toHaveCount(1);
   console.log(await page.getByRole('listitem').filter({hasText : 'pending'}).count());

})

// 16 Count tasks with "done" status

test("Count tasks with 'done' status", async ({page}) =>{

    await expect(page.getByRole('listitem').filter({hasText:'done'})).toHaveCount(2);
    console.log(await page.getByRole('listitem').filter({hasText:'done'}).count());
})

// 17 Verify stock status counts

test("Verify stock status counts", async ({page})=>{
const instock:Locator =  page.locator("div.card").nth(1).getByRole("listitem").filter({hasText : 'In stock'});
const outOfStock:Locator =  page.locator("div.card").nth(1).getByRole("listitem").filter({hasNotText : 'In stock'});

console.log("Instock = ", await instock.count());
console.log("OutOfStock = ", await outOfStock.count());



})

});