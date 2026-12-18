/* there are 2 approaches to capture vidoes in playwright

1) programatically --> more options
2) globally via playwright config files --> less options


video method is available for both page and locator
*/

import {test, chromium, expect} from "@playwright/test"

test("record video demo", async({}, testInfo) =>{

    const browser = await chromium.launch();
    const context = await browser.newContext({
                recordVideo : {
                    dir : 'videos/',
                    size :{
                       width : 1280,
                       height : 720 
                    }
                }
            }
    );

    const page = await context.newPage();

    
    await page.goto('https://www.demoblaze.com/index.html');
    await page.getByRole('link', { name: 'Log in' }).click();

    await page.locator('#loginusername').fill('schag');
    await page.locator('#loginpassword').fill('test123'); //password incorrect
    await page.getByRole('button', { name: 'Log in' }).click();

    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible({timeout:7000});
    await expect(page.locator('#nameofuser')).toContainText('Welcome schag');

    await context.close();  // vvimp --> video file will be saved only when we close the context

    //attach video to HTML file
    const videoPath = await page.video()?.path(); // if video is not avaiable it ll return null else it ll return the path of video

      await testInfo.attach('Execution Video', {
        path: videoPath,
        contentType: 'video/webm'
    });

     await browser.close();
     
})

