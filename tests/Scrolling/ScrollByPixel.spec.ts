import {test,expect} from "@playwright/test"

//static page with all elements loaded
test("Automatic Scrolling until view", async ({page}) =>{

    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/");
    const Qatar_flag = page.getByAltText('Flag of Qatar');
    await expect(Qatar_flag).toBeVisible();

})

//scroll based on pixel
test("scroll based on pixel", async ({page}) =>{

    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/");
    await page.evaluate( ()=>{
        //window.scrollBy(0,2000)
        window.scrollTo(0,2000)
    })

    //it provides specific position or vertical pixels it moved
    const position = await page.evaluate( ()=>{
       return window.scrollY
    })
    
    console.log(position);
})

//scroll until element is viewed
test("scroll to specific element", async ({page}) =>{

     await page.goto("https://www.worldometers.info/geography/flags-of-the-world/");
     const india_flag = await page.getByAltText("Flag of India");
     await india_flag.scrollIntoViewIfNeeded();
     await expect(india_flag).toBeVisible();
})

//scroll till bottom of the page
test("Scroll till End", async ({page}) =>{

    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")
    //await page.evaluate( ()=> window.scrollTo(0, document.body.scrollHeight))
    await page.keyboard.press('End');
    await page.waitForTimeout(3000);
    expect(page.locator("//*[@title='Worldometer']").first()).toBeVisible();
})

//scroll to top

test("scroll to top", async ({page}) =>{

    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")
    await page.keyboard.press('End')
   
    //await page.keyboard.press('Home')

    await page.waitForTimeout(3000)

   // way-1
   /*  await page.evaluate(()=>{
        return window.scrollTo(0,document.body.scrollTop);
    }) */

    //way-2
   // await page.evaluate( ()=> window.scrollTo(0,0))

    //way3 
    await page.evaluate( ()=> window.scrollTo(0, -document.body.scrollHeight))

})

//scroll side
test("scrolling x axis", async ({page}) =>{

    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")
    await page.evaluate( ()=> window.scrollTo(3000, 0))

     const position = await page.evaluate( ()=>{
       return window.scrollX
    })

    console.log(position)
    
})


