import {test, expect} from '@playwright/test';

test('locators are lazy, strict, and auto-wait', async ({page}) =>{

await page.goto("https://app.vwo.com/#login");

// <input 
    // type="email" 
    // class="text-input W(100%)" 
    // name="username" 
    // vwo-html-translate-attr="placeholder" 
    // vwo-html-translate-placeholder="login:enterEmailID" 
    // id="login-username" 
    // data-qa="hocewoqisi" 
    // placeholder="Enter email ID"
    // >

    // Rule 2 - Css Seecltor 
    // id -> #
    // class -> .

    // Create locators — nothing happens yet (lazy)

    let userName = page.locator("#login-username");
    let pwd = page.locator("#login-password");
    let loginbtn = page.locator("#js-login-btn");

    await userName.fill("admin");
    await pwd.fill("pwd123");
    await loginbtn.click();

    let err_msg = page.locator("#js-notification-box-msg");
    await expect(err_msg).toContainText("Your email, password, IP address or location did not match");
 // can also use error_message.getByText()
});