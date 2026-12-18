/*

there are 2 approaches to capture screenshots in playwright

1) programatically --> more options
2) globally via playwright config files --> less options


screenshot method is available for both page and locator
*/


// 1) screenshot demo programatically

import {Locator, test} from "@playwright/test"
import path from "path";

// launching url before each test
test.beforeEach("launching page", async({page}) =>{
    await page.goto("https://playwright.dev/")

})

//capturing screenshot of deafult visible port (default screen)
test("example-1 screenshot", async ({page}) =>{
    await page.screenshot({path : "screenshot/firstsc.png"});
})

//capture screenshot of full page
test("example-2 full page sc", async ({page}) =>{
    await page.screenshot({
         path : "screenshot/fullpagesc.png",
         fullPage : true
        })
})

//capture screenshot with quality option ( quality we can maintain from 0 - 100, above 50 gives better
// quality sc) only available for Jpeg not png

test("capturing quality screenshot", async({page}) =>{
    await page.screenshot({
        path :"screenshot/qualitysc.jpeg",
        type :"jpeg",
        quality : 100
    });
})


// capture and take screenshot of specific area (clip) in webpage, we need to know x, y, width and height

test("capture specfic area screenshot", async ({page}) =>{

    await page.screenshot({
        path : "screenshot/clip.png",
        clip : {
           x : 100,
           y : 200,
           width : 200,
           height : 300
        }
    })

})


// capturing screenshot of specific element in webpage using locator screenshot method

test("element specfic screenshot", async ({page}) =>
{
    const logo = page.locator(".navbar__brand").first();
    await logo.screenshot({path : "screenshot/locatorspecificsc.png"})
})

//capturing screenshot after scrolling into certain point/location

test("screenshot after scrolling into particular loc", async ({page}) =>{

    await page.evaluate(() => {
            window.scrollTo(0, 600);
    })

    await page.screenshot({path : "screenshot/scrolledPage.png"})

})

// mask sensitive info in screenshot

test("masking in sc", async({page}) =>{

    const icon = page.locator(".navbarSearchContainer_Bca1");
    await page.screenshot({
        path : "screenshot/masking.png",
        mask  : [icon]
    })

})

// Hide unwanted window and capture screenshot -- Hide caret

test("Hiding Caret and capture screenshot", async ({page}) =>{
  
    await page.keyboard.press("/");

    await page.screenshot({
        path : "screenshot/hidecaret.png",
        caret : "hide"
    })
})

// transaparent background (omit background) --> works for Png only

test("screenshot by making background transaparant", async ({page}) =>{

    await page.screenshot({
        path : "screenshot/omitbackground.png",
        omitBackground : true
    })

})


// disable animations (useful for gaming websites) (movable images/popup --> disabled)

test("disable animation", async ({page}) =>{

    await page.screenshot({
        path : "screenshot/omitbackground.png",
        animations : "disabled"
    })

})


// combining multiple options and taking screenshot
//full page + mask + disabled animi + good quality

test("multi option sc", async ({page}) =>{

    const  ele:Locator = page.locator("//*[@id='__docusaurus']/nav/div[1]/div[2]/a[1]");

    await page.screenshot({
        path : "screenshot/multiopt.jpeg",
        mask : [ele],
        fullPage : true,
        animations : "disabled",
        quality : 80
    })

})


// dynamic screenshot name using test name so different screenshots with random filename ll be created

test("dynamic test", async({page}, testInfo) =>{

    const curdate = Date.now();

    await page.screenshot({
        path : `screenshot/${testInfo.title}_${curdate}.png`
    })

})


// storing screenshot in buffer location (no physical file created)

test("saving ss in Buffer location", async ({page}) =>{

        const bfr = await page.screenshot();
        console.log(bfr.length)
})

//13. Capture Screenshot into Buffer

// (No file created)

test('@Weeb Screenshot Buffer', async ({ page }) => {

  const imageBuffer = await page.screenshot();
  console.log(`Buffer Size = ${imageBuffer.length} bytes`);
});

//14. Attach screenshot to the html report
test('Attach Screenshot to Report', async ({ page }, testInfo) => {

  // Capture screenshot as Buffer , No file is created
  const screenshot = await page.screenshot();

  // Attach to HTML report
  await testInfo.attach('Homepage Screenshot', {
    body: screenshot,
    contentType: 'image/png'
  });

});

//15. Save Screenshot First, Then Attach to html report


test('Attach Saved Screenshot', async ({ page }, testInfo) => {

  const fileName = `screenshots/home_${Date.now()}.png`;

  await page.screenshot({ path: fileName });

  await testInfo.attach('Homepage Screenshot', {
    path: fileName,
    contentType: 'image/png'
  });


})