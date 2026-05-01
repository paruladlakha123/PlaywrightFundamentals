import {test, expect} from '@playwright/test'

test("Verify Xpath", async({page})=>{
    await page.goto("https://app.vwo.com/#login");

    // let usernameField = page.locator("#login-username");
    
    let userNamefield = page.locator("xpath=//input[@data-qa='hocewoqisi']");
})