import{test, expect} from '@playwright/test'

test("two users", async ({browser}) => {
let adminContext = await browser.newContext();
let adminPage = await adminContext.newPage();

let guestContext = await browser.newContext();
let guestPage = await guestContext.newPage();

adminPage.goto("https://app.vwo.com/#/login");
guestPage.goto("https://app.vwo.com/#dashboard/home");

});