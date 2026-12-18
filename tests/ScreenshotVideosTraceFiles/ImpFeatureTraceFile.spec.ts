/*

3 Approaches to capture Trace file in Playwright:
1. Programatically (Start and stop tracing manually within a test.) 
 --> to analse trace file
    a) we can use this command and it opens traceviewer ( npx playwright show-trace traces/trace-1795179059130.zip)
    b) open https://trace.playwright.dev/ and upload the tracefile directly there
2. Configure tracing in playwright.config.ts (used in most real projects).
3. using CLI command


*/
import { test, chromium, expect } from '@playwright/test';

test('Capture Trace Manually', async ({ }, testInfo) => {

const browser = await chromium.launch();

    const context = await browser.newContext();

    // Start tracing
    await context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
    });

    const page = await context.newPage();

    await page.goto('https://www.demoblaze.com/index.html');
    await page.getByRole('link', { name: 'Log in' }).click();

    await page.locator('#loginusername').fill('schag');
    await page.locator('#loginpassword').fill('test123'); //password incorrect
    await page.getByRole('button', { name: 'Log in' }).click();

    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible({timeout :7000});
    await expect(page.locator('#nameofuser')).toContainText('Welcome schag');

    const tracePath = `traces/trace-${Date.now()}.zip`;  // will use this path later to attach to report

    //stop tracing
    await context.tracing.stop({
        path: tracePath
    });


    // attaching trace file to html report
    await testInfo.attach('Playwright Trace', {
        path: tracePath,
        contentType: 'application/zip'
    });

    await browser.close();

})


// to kill the occupied port  --> npx kill-port 9392 (it ll release this port)
// to analyse the trace file (it ll open trace viewer window) --> npx playwright show-trace traces/trace-1795179059130.zip
