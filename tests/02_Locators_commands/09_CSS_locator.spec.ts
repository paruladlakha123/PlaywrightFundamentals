import{test, expect} from '@playwright/test'

test("Verify count of spans", async({page}) => {
await page.goto("https://awesomeqa.com/css/");

const allspans = page.locator("div.first > span");
const count = await allspans.count(); 
console.log(count); // way2: const allspans = page.locator("div.first > span").count();

const span1 = allspans.first().textContent(); //index 0
const span2 = allspans.nth(1).textContent(); // index 01, span2 
const span3 = allspans.nth(2).textContent();
const span4 = allspans.nth(3).textContent();
const span5 = allspans.nth(4).textContent();
const span6 = allspans.nth(5).textContent();
const span7 = allspans.last().textContent();

console.log(span1);
console.log(span2);
console.log(span3);
console.log(span4);
console.log(span5);
console.log(span6);
console.log(span7);

for(let i = 0; i < count; i++){ // instead of above can also apply for lloop
   let span_ith = await allspans.nth(i).textContent();
    console.log(span_ith);
}

})

