import {test, expect, Locator} from "@playwright/test";

const url = "https://sdetqa.vercel.app/autoplay.html";

test.describe("Data form Validation", ()=>{

    test.beforeEach(async({page})=>{   
        await page.goto(url);
        const loc:Locator = page.getByText("AutoPlay");
        await expect(loc).toBeVisible();
        console.log(await loc.innerText());
        await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");
    })

    test.afterEach(async ({page}) =>{
    await page.close();
    })

//2)  Data form validation

test("input field validation", async ({page}) =>{

    //locate fullname field
    const loc :Locator = page.getByPlaceholder("John Doe");
    await expect(loc).toBeVisible();
    await expect(loc).toBeEnabled();

    //check maxlength attribute in full name , it should be 15

    await expect(loc).toHaveAttribute('maxlength', '15');

    //enter fullname 

    await page.getByRole('textbox', {name:'Full name'}).fill("John Canedy");
    await expect(page.getByRole('textbox', {name:'Full name'})).toHaveValue("John Canedy");

    //locate email field and validate the text

    const email:Locator = page.getByRole('textbox', {name: 'Email'});
    await expect(email).toBeVisible();
    await email.fill("tester@example.com");
   // const emailtext = await email.inputValue();
   // expect(emailtext).toBe('tester@example.com');
     await expect(email).toHaveValue('tester@example.com');

    //locate phone field

    const phone:Locator = page.getByRole('textbox', {name: 'Phone'});
    await expect(phone).toBeVisible();
    await phone.fill("+1 666 777 990");
    await expect(phone).toHaveValue('+1 666 777 990')

    //locate address amd enter multiline address

    const add:string =  `6-232, Amritha platunum towers
                        adithya RadioNodeList, bangalore
                        karnataka`;

    const address:Locator = page.getByRole('textbox',{name:'Address'})
    await expect(address).toBeVisible();
    await address.fill(add);
    console.log(await address.inputValue());

})

//Radio button and checkbox validation

test("Validate radio button and checkbox", async ({page}) =>{

    const maleradio :Locator =  page.getByRole('radio',{name:'Male', exact : true});
    const femaleradio :Locator =  page.getByRole('radio',{name:'Female', exact : true});

    await expect(maleradio).toBeVisible();
    await expect(maleradio).toBeEnabled();

    await expect(femaleradio).toBeVisible();
    await expect(femaleradio).toBeEnabled();

    await femaleradio.check();
    await expect(femaleradio).toBeChecked();
    await expect(maleradio).not.toBeChecked();

})

// checkbox demo

test.only("checkbox demo", async ({page}) =>{

    const all_checkbox_loc = await page.locator("div.check-group input").all(); 

    //to check single checkbox

    const loc :Locator =  page.getByLabel('Sun');
    //await loc.check();
    await loc.setChecked(true);
    await page.waitForTimeout(2000);

   //to check all checbox way-1

    const all_checkbox  = await page.locator("div.check-group input").all();
    for(let chx of all_checkbox){
        await chx.check();
        expect(chx).toBeChecked();
        await page.waitForTimeout(2000);
    } 

    //to check all checkbox way2

    const all_loc = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

    const all_loctor_array = all_loc.map((day) =>{
        return page.getByLabel(day);
    })
    
    for(let n of all_loctor_array){
        await n.check();
        await expect(n).toBeChecked();
    } 

    //way3

    for(let day of all_loc){
        const loc = page.getByLabel(day);
        await loc.check();
        expect(loc).toBeChecked();
    }

    //uncheck last 3 checkbox

    for(let day of ['fri','sat','sun']){
        const loc = page.getByLabel(day);
        await loc.uncheck();
        expect(loc).not.toBeChecked();
        await page.waitForTimeout(3000);
    }

    for (let day of all_loc){
        const loc = page.getByLabel(day);
        if(await loc.isChecked()){
            await loc.uncheck();
            await expect(loc).not.toBeChecked();

        }else {
            await loc.check();
           await expect(loc).toBeChecked();
        }  
    } 

    //select checkbox using index

    const array_index = [1,3,6];

    for(let ar of array_index)
    {
        await all_checkbox_loc[ar].check();
        await page.waitForTimeout(3000);
    }
})

test("submit button validation", async ({page}) =>{

    const submit_btn : Locator = page.getByRole('button', {name : 'Submit'}).first();
    await expect(submit_btn).toBeVisible();
    console.log(await submit_btn.click());
    await expect(submit_btn).toBeEnabled();
   

})

test("Additional test cases", async ({page}) =>{

    const submit_button = page.getByRole('button', {name : 'Submit'}).first();
    expect(submit_button).toBeVisible();

    await submit_button.click();
    await page.waitForTimeout(2000);

   const loc = await page.locator('#formErrors').innerText();
await expect(loc).toContain('Please fix the following');

})

})

