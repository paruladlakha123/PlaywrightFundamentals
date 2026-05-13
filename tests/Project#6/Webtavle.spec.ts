import{test, expect} from '@playwright/test';

test("Verify search for kabir in webtable and validate", async ({page}) =>{
    
    await page.goto("https://app.thetestingacademy.com/playwright/webtable");

    await page.getByRole('searchbox',{name : 'Search employee table'}).fill('kabir');



   // await page.pause(); // better way, it will open the inspector and pause 
 //   await page.waitForTimeout(5000); hardwait
    await page.locator('tr')
    .filter({hasText: 'Kabir.Khan'})
    .getByRole('checkbox')
    .check();
    // await page.pause();

     let vrifyName = await page.locator('#selected-output'); 
     await expect(vrifyName).toContainText('Kabir.Khan');
});