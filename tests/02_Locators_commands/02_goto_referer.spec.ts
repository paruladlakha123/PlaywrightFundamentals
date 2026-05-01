import{test, expect} from '@playwright/test'

test("Verify referer",async ({page})=>{

    await page.goto("https://app.com/landing", {
    referer:"https://google.com/search?q=testing+academy"
});

console.log("Page loaded with Google as referer");
console.log("URL:", page.url())
});

//Referer: It sets the Referer HTTP request header. 
// When the browser hits app.com, the server sees a note saying the user just came from a Google search for "testing academy." 
// This is vital for testing Marketing Attribution or Access Control logic that depends on where a user originated.