import{chromium} from 'playwright';

async function multiTab(){
    let browser = await chromium.launch({headless: false});
    let context = await browser.newContext();
    let page1 = await context.newPage();
    await page1.goto("https://app.vwo.com/#login");
    console.log("Tab1");

    //tab 2 same context, shares cookies with tab1
    let page2 = await context.newPage();
    await page2.goto("https://app.vwo.com/#dashboard");
    console.log("tab2");
}

multiTab();