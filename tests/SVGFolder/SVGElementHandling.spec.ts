// SVG -> scalable vector graphics

import {test,expect} from "@playwright/test"

test("SVG elements handle", async ({page}) =>{
        await page.goto("https://sdetqa.vercel.app/autoplay")
        const rect_elements = await page.locator("svg rect").nth(1).getAttribute('fill')
        console.log(rect_elements)
})