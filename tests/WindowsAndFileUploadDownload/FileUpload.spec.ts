import {test,expect} from "@playwright/test"

test.beforeEach("launching url", async ({page}) =>{
   await page.goto("https://sdetqa.vercel.app/autoplay.html");
   await expect(page).toHaveURL(/autoplay/)

})

test.afterEach("closing file", async ({page})=>{
    await page.close();
})

test("Single file upload", async({page}) =>{

      const single_file_upload = page.locator("#singleFileInput");
      const upload_single_file_button = page.getByRole('button', {name :'Upload Single File'});
      const success_single_file_msg = page.locator("#singleFileStatus");

      //uploading file

      await single_file_upload.setInputFiles("Uploads/Document 49_8.jpg");
      await upload_single_file_button.click();
      await expect(success_single_file_msg).toHaveText(/Single file selected: Document 49_8.jpg/);
      await page.waitForTimeout(5000);
})


test("Multiple file upload", async ({page}) =>{

    const multiple_file = page.locator('#multipleFilesInput');
    const multiple_file_upload_btn = page.getByRole('button', {name: 'Upload Multiple Files'})
    const multiple_file_status = page.locator("#multipleFilesStatus");

    await page.waitForLoadState('load');

    await multiple_file.setInputFiles(['Uploads/Document 49_6.jpg','Uploads/Document 49_7.jpg','Uploads/Document 49_8.jpg']);
    await multiple_file_upload_btn.click();
    await expect(multiple_file_status).toHaveText(/Document 49_6.jpg/);
    await expect(multiple_file_status).toHaveText(/Document 49_7.jpg/);
    await expect(multiple_file_status).toHaveText(/Document 49_8.jpg/);
    await page.waitForTimeout(5000);

})