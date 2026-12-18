import {test, expect} from "@playwright/test"

test.beforeEach("launch", async ({page}) =>{
     await page.goto("https://sdetqa.vercel.app/autoplay");
})

/*test.afterEach("close browser", async({page}) =>{
    await page.close();
}) */

//toggle btn
test("simple mouse click", async ({page}) =>
{
    const toggle_btn = page.locator('#toggleBtn');
    console.log(await toggle_btn.innerText());

    await toggle_btn.dblclick();
    await page.waitForTimeout(3000);

    console.log(await toggle_btn.innerText());
     
})

//right click operation
test("right click demo", async ({page}) =>{

    const rgt_click_btn = page.getByRole('button', {name : 'Right Click Me'});
    await rgt_click_btn.click({button : 'right'})

    await page.waitForTimeout(3000);

    const delete_buttonpage = page.locator("button[data-action='Delete']"); 

    const all_options = await page.locator("#customContextMenu button").allInnerTexts();
    console.log(all_options);
    await expect(all_options).toEqual(['Edit', 'Cut', 'Copy', 'Paste', 'Delete', 'Quit']);

    expect(delete_buttonpage).toBeVisible();

     page.once("dialog", (dialog) =>{
        console.log(dialog.type())
        console.log(dialog.message())
        dialog.accept()
    })

    await delete_buttonpage.click(); 
})

//Mouse Hover

test("tool tip", async ({page}) =>{

    const tool_tip = page.locator("//span[text()='Hover me']")
    await tool_tip.hover(); //to do mouse hover
    await expect(tool_tip).toBeVisible()

    console.log(await tool_tip.getAttribute('title'));

})

//double click

test("double click", async ({page}) =>{

    page.on("dialog", (dialog) =>{
        console.log(dialog.message());
        dialog.accept();
    })
    const dbl_click = page.getByRole('button',{name : 'Double click'});
    await dbl_click.dblclick();
})

test("double click another example", async ({page}) =>{

    const inp1 = page.locator("#field1");
    const inp2 = page.locator("#field2");

    const copy_txt_btn =  page.getByRole('button', {name : 'Copy Text'})
    await expect(copy_txt_btn).toBeVisible();
    await expect(copy_txt_btn).toBeEnabled();
    await copy_txt_btn.dblclick();
    expect(await inp1.innerText()).toEqual(await inp2.innerText());
})

//drag and drop

test("drag and drop demo", async ({page}) =>{
       const drag_me = page.getByText('Drag me', {exact : true})
       const drop_zone = page.getByText('Drop zone', {exact : true})

      page.on("dialog", (dialog) =>{
        console.log(dialog.message());
        dialog.accept();
    })

       drag_me.dragTo(drop_zone);
       await page.waitForTimeout(3000);

})