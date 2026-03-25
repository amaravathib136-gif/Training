import { test, expect } from '@playwright/test';

test.only('Locators', async ({ page }) => {

test.setTimeout(80000); 
await page.goto(" https://vinothqaacademy.com/mouse-event/");

await page.waitForTimeout(3000);

const download = await page.locator('//a[text()="About Me"]').nth(1);


//mouse hover
await download.hover();
   await page.waitForTimeout(3000);

// right click
const button = await page.locator('#rightBtn');
 await button.click({button : 'right'})

 await page.waitForTimeout(3000);

})
 test.skip ('Darag and Drop', async ({ page }) => {

  test.setTimeout(80000); 
await page.goto(" https://vinothqaacademy.com/mouse-event/");

await page.waitForTimeout(3000);

const drag =  page.locator('#dragItem');
const dropeHere =  page. locator('#dropZone');

 //drag and drop
 
 await drag.dragTo(dropeHere);

 await page.waitForTimeout(3000);




 })

//DoubleClick
test('Double Click', async ({ page }) => {
 
    test.setTimeout(12000);
    await page.goto("https://vinothqaacademy.com/mouse-event/");
    const double = await page.locator('#doubleBtn');
    //dbl click
    await double.dblclick();
    //expect(page.locator('#doublestatus')).toBeVisible();
    expect(page.locator('#doublestatus')).toBeTruthy();
 
 
})