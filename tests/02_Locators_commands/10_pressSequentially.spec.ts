import{test, expect} from '@playwright/test'

test("Verify pressSequentially", async({page}) => {
await page.goto("https://awesomeqa.com/practice.html");
await page.locator('[name="firstname"]').pressSequentially("my name is parul", {delay: 200});
await page.waitForTimeout(5000);
await page.goto("https://app.vwo.com/login");
await page.waitForTimeout(5000);
await page.goBack();
await page.waitForTimeout(5000);
});
