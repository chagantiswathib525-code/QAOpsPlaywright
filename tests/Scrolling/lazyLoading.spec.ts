import {test,expect} from "@playwright/test"

test("lazy page loading", async ({page}) =>{

    await page.goto("https://www.booksbykilo.in/new-books")

    let initial_position = 0;

    while(true){
 
    await page.evaluate( ()=> window.scrollTo(0, document.body.scrollHeight))

    await page.waitForTimeout(3000);

    let current_position = await page.evaluate (()=> document.body.scrollHeight)

    console.log(`intial position : ${initial_position}`);
    console.log(`current position : ${current_position}`);

    if(initial_position === current_position){
        break;
    }
    initial_position = current_position;
}

console.log("end of page")

})