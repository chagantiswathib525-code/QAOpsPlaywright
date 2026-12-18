import {test, expect, Locator} from "@playwright/test";

test("popup handling", async ({page}) =>{
    await page.goto("https://sdetqa.vercel.app/autoplay.html");

    const popup_button = page.getByRole('button', {name:'Popup'});
    const popup_yes_btn = page.getByRole("button",{name:'Yes'});
    const popup_no_btn = page.getByRole("link",{name :'No, maybe next time'});
    const popup_text = page.getByRole("heading",{name :'Be always in touch'});

    expect(popup_button).toBeVisible();
    expect(popup_button).toBeEnabled();
    await popup_button.click();
    //await popup_yes_btn.click();
    console.log(await popup_text.innerText());
    await expect(popup_text).toHaveText("Be always in touch");
    await popup_no_btn.click();

    expect(page.locator('#inlinePopup')).toBeHidden();
})


