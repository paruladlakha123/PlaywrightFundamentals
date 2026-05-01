import {test, expect} from '@playwright/test'

test("Verify Xpath", async({page})=> {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

   let makeAppointmentBtn = page.locator("xpath=//a[contains(@id,'menu-toggle')]");
   let makeAppointmentBtn = page.locator("xpath=//a[contains(text(),'Make')]");
   let makeAppointmentBtn = page.locator("xpath=//a[starts-with(@id,"btn")]");
   let makeAppointmentBtn = page.locator("//a[text()='Make Appointment']"); //exact match
   let makeAppointmentBtn = page.locator("xpath=//a[text()='Make Appointment' or @id='btn-make-appointment']"); //either true
   let makeAppointmentBtn = page.locator("xpath=//a[text()='Make Appointment' and @id='btn-make-appointment']"); //both true
   let makeAppointmentBtn = page.locator("xpath=//a[normalize-space()='Make Appointment']");
   await makeAppointmentBtn.click();
})

// , comma in contains functions
// = in other xpath functions