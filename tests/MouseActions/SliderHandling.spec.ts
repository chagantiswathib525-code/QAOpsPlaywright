import {test, expect} from "@playwright/test"

test("slider demo", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/autoplay");
    const range_slider = page.locator('#priceSlider');
    expect(range_slider).toBeVisible();

    //focusing in the dot available on slider to move
    await range_slider.focus();
    await page.keyboard.press('Home');

    for(let i =0; i<70; i++){
        await page.keyboard.press('ArrowRight');
    }

    await page.waitForTimeout(3000);

})


//Assignment
test("Price Range Slider", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/autoplay");
    const first_slider = page.locator('#slider-range  span').first();
    const last_slider = page.locator("#slider-range  span").last();
 
     last_slider.focus();
    await last_slider.press('End');

    first_slider.focus();
    await first_slider.press('Home');

      for(let i =0; i<200; i++)
    {
        await first_slider.press('ArrowRight');
    }

   await page.waitForTimeout(2000);

    for(let i=0; i<200; i++)
    {
        await last_slider.press('ArrowLeft');
    }

    console.log(await page.locator('#amount').inputValue());
    

})