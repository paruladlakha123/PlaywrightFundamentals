import{test, expect} from '@playwright/test'

test.describe("Verify multiple elements", () =>{
    test("Basic test- verify page title", async({page})=>{

         await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

        const rightLinkText = await page.locator('a.list-group-item').allInnerTexts();
        console.log(rightLinkText.length);
        for(const linkText of rightLinkText){
            await page.getByText(linkText).first().click();
            break;
        }
         
        const rightLink = await page.locator('a.list-group-item').all();
            for(const link of rightLink){
              console.log(await link.getAttribute("href"));
        }
    });
});