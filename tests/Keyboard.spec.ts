import { test, expect } from '@playwright/test';

test.only('Keyboard', async ({ page }) => {

test.setTimeout(80000); 
await page.goto(" https://gotranscript.com/text-compare");
await page.waitForTimeout(3000);
await page. locator('//textarea[@name="text1"]').fill("playwright Automation");
//ctrl+A - Select the text
await page.keyboard.press('Control+A');
//ctrl+C -select the text
await page.keyboard.press('Control+C');
//tab

await page.keyboard.down('Tab');
await page.keyboard.up('Tab');

//ctrl+V
await page.keyboard.press('Control+V');

await page.waitForTimeout(3000);
//Backspace
await page.keyboard.press('Backspace');
// Select all text
await page.keyboard.press('Control+A');

// Delete selected text
await page.keyboard.press('Delete');
await page.waitForTimeout(5000);

// Assertion
expect (page. locator('//textarea[@name="text1"]')).toHaveValue('playwright Automation');
await page.waitForTimeout(5000);
})