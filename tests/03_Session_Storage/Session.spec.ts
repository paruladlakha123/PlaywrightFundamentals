import{chromium} from 'playwright'

async function saveSession(){
    let browser = await chromium.launch({headless: false});
    let context = await browser.newContext();
    let page = await context.newPage();


await page.goto("https://app.vwo.com/#login");
//await page.waitForTimeout(2000);

await page.fill("#login-username","opg73@singleuseemail.site");
await page.fill("#login-password","Wingify@4321");
await page.click("#js-login-btn");

await context.storageState({path: "./user-session.json"});
console.log("session saved to user-session file");

await browser.close()

}

saveSession();