import { test, expect } from '@playwright/test';

test.describe('Webtable tests', ()=>{

    test("Verify that Roland Mendel is actually living in the Austria", async({page})=>{
        
        await page.goto('https://awesomeqa.com/webtable.html') 
       
        //xpath -//table[@id="customers"]/tbody/tr[4]/td[2]
        //just divide above xpath in 3 parts and find row 4 and col 2 in next steps

    //     let firstPart = '//table[@id="customers"]/tbody/tr[';
    //     let secondPart = ']/td[';
    //     let thirdPart = ']';
 
    //     const rows = await page.locator('//table[@id="customers"]/tbody/tr').count();
    //     const cols = await page.locator('//table[@id="customers"]/tbody/tr/td[2]').count(); 

    //     for(let i = 2; i <= rows; i++){
    //         for(let j =1; j <= cols; j++){
    //        const dynamicPath =`${firstPart}${i}${secondPart}${j}${thirdPart}`;
    //        const contact = await page.locator(dynamicPath).innerText();

    //        if(contact.includes('Roland Mendel')){
    //         const contryPath = `${dynamicPath}/following-sibling::td`;
    //         const countryName = await page.locator(contryPath).innerText();
    //         console.log('Roland is in country', countryName);
    //        }
    //     }// for j 
    //  } // for i

    //playwright native recommended
const rowX = page.locator('#customers tbody tr',{hasText : 'Helen Bennett'});
const countryX = await rowX.locator('td').nth(2).innerText();
console.log(`Helen Bennett is in country ${countryX}`);

    })
})