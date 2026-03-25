import { test, expect } from '@playwright/test';

test.only('Login into sauce demo', async ({ page }) => {

await page.goto("https://www.saucedemo.com/" );

await expect(page.getByText('Swag Labs')).toBeVisible()

await page.getByPlaceholder('username').fill('standard_user');

await page.getByPlaceholder('password').fill('secret_sauce');

await page.getByRole('button', {name: 'Login'}).click();
await page.waitForTimeout(3000);

const productText = page.locator("//span[@class='title']").textContent();
console.log(productText);
expect(productText).toBeTruthy();



})

