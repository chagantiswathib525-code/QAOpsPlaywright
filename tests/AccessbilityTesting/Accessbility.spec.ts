import {test, expect} from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

test("Accessibility Testing", async ({page}) =>{
    await page.goto("https://sdetqa.vercel.app/accessibility_test_app")
    const results = await new AxeBuilder({page}).analyze();
    //expect(results.violations).toEqual([])
    console.log(results.violations); //to print all violotions in webpage
    console.log(results.violations.length) // to get the no of violotions in webpage

for(let result of results.violations)
{
    console.log(result.id)
    console.log(result.impact)
    console.log(result.description)
}

console.log("*********")

console.log("scanning specific section")

})

test("Scanning specific section by including", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/accessibility_test_app")

    const specific_page_results = await new AxeBuilder({page}).include("#section-login").analyze(); //same we can exclude specific section of page using exclude function
    console.log(specific_page_results.violations)
     console.log(specific_page_results.violations.length)

})

test("Scanning specific section by excluding", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/accessibility_test_app")

    const specific_page_results = await new AxeBuilder({page}).exclude("#section-footer").analyze(); //same we can exclude specific section of page using exclude function
    console.log(specific_page_results.violations)
     console.log(specific_page_results.violations.length)

})

test("Scanning specific section", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/accessibility_test_app")

    const specific_page_results = await new AxeBuilder({page}).
                                withTags(['wcag2a','wcag412'])
                                .analyze(); //same we can filter the page using the tags
    console.log(specific_page_results.violations);
     console.log(specific_page_results.violations.length);

})


test("Scanning specific section with tags", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/accessibility_test_app")

    const specific_page_results = await new AxeBuilder({page}).
                                withTags(['wcag2a','wcag412']).
                                analyze(); //same we can filter the page using the tags (it prints if we have atleast 1 tag in the output)
    console.log(specific_page_results.violations);
     console.log(specific_page_results.violations.length);

}) 

//skip checking particular rules

test("Scanning specific with diable rules section", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/accessibility_test_app")

    const specific_page_results = await new AxeBuilder({page}).
                                disableRules(['color-contrast','landmark-contentinfo-is-top-level'])
                                .analyze(); //same we can ignore few rules while anlaysing and other rules ll be analysed
    console.log(specific_page_results.violations);
     console.log(specific_page_results.violations.length);

}) 

//Export scan results as zip attachment in html report

test("Print Results in HTML report", async ({page}, testInfo) =>{
     
    await page.goto("https://sdetqa.vercel.app/accessibility_test_app");
    const results = await new AxeBuilder({page}).analyze();

    testInfo.attach("accessbility results.json",
        {
            body : JSON.stringify(results),
            contentType : "application/json"
        })

    console.log("Report attached")


})



