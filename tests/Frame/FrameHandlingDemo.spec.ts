import {test, expect, Frame} from "@playwright/test"

test("Frame handling", async ({page}) =>{

        await page.goto("http://ui.vision/demo/webtest/frames/");
        console.log("no of frames in page ", page.frames().length); //not auto waited
        await expect(page.frames().length).toBe(7);
})


//way-1 not recommended because this page.frame(loc) will not auto wait until frame loads
test("Using page.frame", async ({page}) =>{

        await page.goto("http://ui.vision/demo/webtest/frames/");

        //we can pass frame name or url of the frame
       //const frame_1 = page.locator("frame[src='frame_1.html']")
       const frame_1 = page.frame({ url : 'https://ui.vision/demo/webtest/frames/frame_1'})

       if(frame_1){
          await frame_1.locator("input[name='mytext1']").fill('swathi');
       }
       else{
         console.log("frame-1 not loaded");
       }

})

// way-2 using frameLocator() --> auto waits automatically no need to keep await for frame object

test("using frame locator", async ({page}) =>{

        await page.goto('https://ui.vision/demo/webtest/frames/');
        const loc = page.frameLocator("frame[src='frame_1.html']").locator("input[name='mytext1']")
        await loc.fill("swathi");
})

test ("@frame inner frames", async ({page}) =>{

          await page.goto('https://ui.vision/demo/webtest/frames/');
          const parent_frame = page.frameLocator("frame[src='frame_3.html']")
          await parent_frame.locator("input[name='mytext3']").fill('swathi');

         //inner frame (child frame)

         const child_frame = parent_frame.frameLocator("iframe[src ='https://docs.google.com/forms/d/e/1FAIpQLSf5WiH3jEQApYku0Rl_nreU6_YMuLKAH5ffHuASyykQSIBjmg/viewform?embedded=true']")
         await child_frame.getByRole('radio', {name : 'I am a human'}).check();
         await child_frame.getByRole('checkbox', {name :'Web Testing'}).check();
         await child_frame.getByRole('button', {name : 'Next'}).click();
         await child_frame.locator("//input[@jsname='YPqjbf']").first().fill('hello');
         await child_frame.locator("//textarea[@jsname='YPqjbf']").last().fill('swathi');
         await child_frame.getByRole('button', {name : 'Submit'}).click();

})

