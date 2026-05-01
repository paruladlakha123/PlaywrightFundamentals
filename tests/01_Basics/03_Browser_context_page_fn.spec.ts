import {chromium, Browser, BrowserContext, Page} from 'playwright';

async function run(){
    //level1 : Launch browser - heaviest operation, do it once  
let browser: Browser = await chromium.launch({headless: false });
console.log("browser launched",browser);

// level2: create context - fresh session, isolated cookies
let context: BrowserContext = await browser.newContext();
console.log("context launched", context);

//level3: open page - a tab inside  the context
let page: Page = await context.newPage();
console.log("Page loaded", page);

await page.goto("https://google.com");
console.log("Title:", await page.title());

//cleanup - reverse order
await page.close();
await context.close();
await browser.close();
}

run();