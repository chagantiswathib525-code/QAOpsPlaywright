import {test,expect} from "@playwright/test"

test("handling ShadowDOM", async ({page}) =>{

    await page.goto("https://sdetqa.vercel.app/autoplay");

    const heading_shadow = page.locator('h3', {hasText : ' Shadow DOM'});
    await heading_shadow.scrollIntoViewIfNeeded();
    await expect(heading_shadow).toBeVisible();

    const shadow_host = page.locator("#shadow_host");
    await expect(shadow_host).toBeVisible();

    const mobile = page.locator('#shadow_content')
    await expect(mobile).toBeVisible();

    const laptop = page.locator('#nested_shadow_content')
    await expect(laptop).toHaveText('Laptops');

    const blog_link = shadow_host.getByText('Blog');
    const textbox = shadow_host.locator("input[type='text']");
    const checkbox = shadow_host.locator("input[type='checkbox']")
    const choose_file = shadow_host.locator("input[type='file']")
    const youtube_link = page.getByRole('link',{name :'Youtube'});

    await expect(youtube_link).toBeVisible();

    await expect(blog_link).toBeVisible();
    await expect(blog_link).toHaveAttribute('href', 'https://www.pavantestingtools.com/');

    await textbox.fill("swathi welcome")
    await expect(textbox).toHaveValue('swathi welcome')

    await checkbox.check();
    await expect(checkbox).toBeChecked();

    await choose_file.setInputFiles('Uploads/Document 49_6.jpg')

   




})