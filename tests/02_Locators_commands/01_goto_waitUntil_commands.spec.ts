import{test, expect} from '@playwright/test';

test("verify goto commands with diff waitUntil options", async ({page}) => {

    await page.goto("https://app.com/page1",{waitUntil: "commit"});
    console.log("commit: server responded");

    await page.goto("https://app.com/page2",{waitUntil: "domcontentloaded"});
    console.log("domcontentloaded: https parsed");

    await page.goto("https://app.com/page3",{waitUntil: "load"}); //DEAFULT
    console.log("load: all resorces loaded");

    await page.goto("https://app.com/page4",{waitUntil: "networkidle"}); //SLOWEST, wait for all network activity to stop
    console.log("networkidle:no requests for 500ms");

})