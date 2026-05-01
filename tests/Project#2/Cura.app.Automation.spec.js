import{test, expect} from '@playwright/test'

test('Verify login and make appointment', async({page})=>{

    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    let makeApointmentBtn = page.locator("#btn-make-appointment");
    await  makeApointmentBtn.click();

    let userName = page.locator("#txt-username");
    let password = page.locator("#txt-password");
    let loginBtn = page.locator("#btn-login");

    await userName.fill("John Doe");
    await password.fill("ThisIsNotAPassword"); 
    await loginBtn.click();

    await expect(page).toHaveURL("https://katalon-demo-cura.herokuapp.com/#appointment");
    await expect(page.locator('h2')).toHaveText("Make Appointment");
    // way2: //h2[text()='Make Appointment'] 

})