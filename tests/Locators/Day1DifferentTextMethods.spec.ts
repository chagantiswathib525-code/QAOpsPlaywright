import {test,expect,Locator} from "@playwright/test";

// all();
//allTextContent();
//allInnerText();
//textContent();
//innerText();
test("difference between innertext and textcontent", async ({page}) =>{

       await page.goto("https://demowebshop.tricentis.com/");
       const loc :Locator = page.locator(".product-title>a");
       console.log(await loc.count());

       console.log("Inner Text is" , await loc.nth(1).innerText());
       console.log("Text content is", await loc.nth(1).textContent());

       console.log(await loc.allInnerTexts());
       console.log("*********");
       console.log(await loc.allTextContents());

       let locstext = await loc.allTextContents();

       const product_items = locstext.map(text => text.trim());
       console.log(product_items);

       const prods = loc.all();
       for(let p of await prods){
            console.log(await p.innerText());
       }
               
})