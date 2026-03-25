import { test, expect } from '@playwright/test';

test.only('Datepicker', async ({ page }) => {
 
   page.setDefaultNavigationTimeout(60000);
 
  await page.goto('https://testautomationpractice.blogspot.com/');
 
  await page.locator('#datepicker').click();
 
  const year = "2026";
  const month = "June";
  const date = "4";
 
  while (true) {
 
    const currentMonth = await page.locator('.ui-datepicker-month').textContent();
    const currentYear = await page.locator('.ui-datepicker-year').textContent();
 
    if (currentYear == year && currentMonth == month) {
      break;
    }
 
    await page.locator('.ui-datepicker-next').click();
  }
 
  //await page.locator("//a[text()='"+date+"']").click();
 
   const multipleLocators =await page.$$('//a[@class="ui-state-default"]');

 for(const locatorElement of multipleLocators) {
     const value = await locatorElement. textContent();

     console.log(value);
     if(value?.includes(date)) {

         await locatorElement.click();
      break;

     }
 
    }
    
 await page.waitForTimeout(5000);   
    
}); 