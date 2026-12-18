import {test,expect, Locator} from "@playwright/test";

test.describe("Dropdown Demo", ()=>{

test.beforeEach(async ({page}) =>{
    await page.goto("https://sdetqa.vercel.app/autoplay.html");
})

test.afterEach( async ({page})=>{
   await page.close();
})

//to validate default value available in dropdown
test("First drop down", async ({page}) =>{

    const loc: Locator = page.locator("//select[@id ='country']");
    await expect(loc).toBeVisible();
    await expect(loc).toHaveValue('india');

})
//to select the value the dropdown value

test("To select value from first dropdown", async ({page}) =>{

    const loc: Locator = page.locator("select#country");
    await loc.selectOption('usa');
    await page.waitForTimeout(3000);
})

test("To select based on index", async ({page}) =>{

    const loc: Locator = page.locator("select#country");
    await loc.selectOption({index:3});
    await page.waitForTimeout(3000);
})

test("Select by using the combination of value and label", async ({page}) =>{

   const loc :Locator =  page.locator("#country");
   await loc.selectOption({value:'france', label:'France'});
   await page.waitForTimeout(3000);
})

//count of items
test("counting the no of items", async({page}) =>{
  //const loc : Locator = page.locator("select#country option");
  const loc :Locator = page.locator("#country").locator("option"); //chaining locator
  await expect(loc).toHaveCount(5);
})

//get all options and verify germany is available or not

test("verify text content", async ({page}) =>{

    const loc :Locator = page.locator("#country option");
    const alloptions : string[] = await loc.allTextContents();
   /* if(alloptions.includes('germany')){
        console.log("germany found");
    } */
    expect(alloptions).toContain("Germany");

    //to print all 
    for(let option of alloptions){
        console.log((option))
    }
})

// 2) multi select dropdown

test("multi select dropdown demo", async ({page}) =>{

    //to validate the dropdown is available or not

    await page.goto("https://sdetqa.vercel.app/autoplay.html");
    const loc: Locator = page.locator("#colors");
    await expect(loc).toBeVisible();

    // to check the default value

    await expect(loc).toHaveValue('blue');

    // to select multiple options using label

    //await loc.selectOption([{label : 'Red'}, {label : 'Green'}, {label : 'Yellow'}]);

    // to select multiple options using value

    //await loc.selectOption([{value : 'red'}, {value : 'green'}, {value : 'yellow'}]);

    // to select multiple options using index

    await loc.selectOption([{index: 0}, {index : 2}, {index :3}])
    await expect(loc).toHaveValues(['red', 'green', 'yellow']);
    // select values should match inputs

   const alloptions : string[] = await loc.allTextContents();
   for(let option of alloptions){
    console.log(option);
   }

})

   // 3) Sorted Dropdown validations

test("sorted dropdown", async ({page}) =>{

   //validate dropdown
   await expect(page.locator("#sorted")).toBeVisible();

   //locate sorted dropdown options
   const loc4 :Locator =  page.locator("#sorted option");
   const alloptions : string[] = await loc4.allTextContents();
   const orginal_array = alloptions;
   const sorted_array : string[] = await alloptions.sort();
   console.log(alloptions);
   console.log("original array", orginal_array);
   console.log("sorted array", sorted_array);

   expect(orginal_array).toEqual(sorted_array);

})

test("colors dropdown multiselect", async ({page}) =>{
    await page.goto("https://sdetqa.vercel.app/autoplay.html");
    const colors_multidropdown:Locator =  page.locator("#colors option");
    const all_options:string[] = await colors_multidropdown.allTextContents();
    const all_rev_options = all_options;
    const original_array = all_options;
    const sorted_array = [...all_rev_options].sort();

    console.log("gathered options", all_options);
    console.log("gathered rev options", all_rev_options);
    console.log("original array", original_array);
    console.log("sorted array", sorted_array);

   // expect(original_array).toEqual(sorted_array);




})

})