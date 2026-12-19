import {test,expect, Locator} from "@playwright/test"

test.describe("Different types of dialogs/alerts", ()=>{

    test.beforeEach("Launching page", async ({page}) =>{
        await page.goto("https://sdetqa.vercel.app/autoplay.html");
        await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");
    })

    test.afterEach("Closing the page", async ({page}) =>{
        await page.close();
    })

    test("handling dialogs", async ({page}) =>{
        

        //PW automatically clicks on alert and handle it
        const simple_dialog = page.getByRole("button",{name : 'Simple'});
        expect(simple_dialog).toBeVisible();
        await simple_dialog.click();

         //operations on simple alert (to get text/to perform any visible operation in alert we have to register alert handler)

          /*   //registering the dialog handle
        page.on("dialog", (dialog) => {
            console.log(dialog.type());
            console.log(dialog.message());
            dialog.dismiss();
        })
    
        const simple_dialog_op = page.getByRole("button",{name :'Simple'});
        await simple_dialog_op.click(); */
        
 })
       
test("Handling Confirm Alert", async ({page}) => {
       
            page.on("dialog", (dialog) =>{
            console.log("Type of Dialog is:", dialog.type());
            console.log("Dialog message is:", dialog.message());
            dialog.accept();
        })

        const confirm_alert =  page.getByRole('button',{name:'Confirm'});
        confirm_alert.click();
        await page.waitForTimeout(3000);
        
    })
test("Handling prompt alert", async ({page}) =>{

    page.on("dialog", (dialog) =>{
       console.log(dialog.type());
       dialog.accept("swathi");
       console.log(dialog.message());
    })


    const prompt_alert = page.getByRole('button', {name : 'Prompt'});
    prompt_alert.click()
    await page.waitForTimeout(3000);

    //popup
})

})
