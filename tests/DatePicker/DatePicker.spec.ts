import {test, expect, Locator, Page} from "@playwright/test";

async function selectDate(page:Page, targetmonth:string, targetDate:string, targetyear:string, isfuture?:Boolean){

    while(true) {

    const currentMonth = await page.locator('.ui-datepicker-month').innerText();
    const currentYear = await page.locator('.ui-datepicker-year').innerText();

      console.log('target month' , targetmonth);
      console.log('target year', targetyear);

      console.log('UI month' , currentMonth);
      console.log('UI year', currentYear);

      if(currentMonth === targetmonth && currentYear === targetyear){
        break;
        
      }
      if(isfuture){
        await page.locator("//a[@title='Next']").click();
      }
      else{
         await page.locator("//a[@title='Prev']").click();
      }
    }
  //Select the date
  const dates= await page.locator('.ui-datepicker-calendar td').all()

  for(const date of dates){
    const dayText=await date.innerText()

    if(dayText===targetDate){
      await date.click();
      break;
    }
  }

}


test("First Date Picker", async ({page}) =>{

    //way1 directly passing the date using fill method

    await page.goto("https://sdetqa.vercel.app/autoplay");
    await expect(page.getByText("AutoPlay")).toBeVisible();

    const first_datepicker : Locator = page.locator("#datepicker1");
    await expect(first_datepicker).toBeVisible();
 
    first_datepicker.click();

    const actual_date = '15'; 
    const actual_month = 'March';
    const actual_year = '2020';

    selectDate(page,actual_month,actual_date,actual_year,false);
  
    //await expect(first_datepicker).toHaveValue('08/08/2020');

     await page.waitForTimeout(3000);

})
