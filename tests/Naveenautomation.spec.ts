import { test, expect, Locator } from '@playwright/test';

test.only('Locators', async ({ page }) => {

await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register" );
page.setDefaultNavigationTimeout(6000);

//1.id-Unique
const firstname:Locator = page.locator('#input-firstname');
const lastname = page.locator('#input-lastname');

await firstname.fill('Amaravathi');
await lastname.fill('Automation');

//2. class
const logo = page.locator('.img-responsive');
const logoexist = await logo.isEnabled();
expect(logoexist).toBeTruthy();

//Text
const header: Locator = page.locator('text=Register Account');
expect(await header.isVisible()).toBeTruthy();
console.log(await header.isVisible());

const continueBtn: Locator = page.locator('text=Continue');
const ContinueEnabled = await continueBtn.isEnabled();
console.log(ContinueEnabled);

//4. CSSLocator
const Email = page.locator('css=input#input-email');
const telephone = page.locator('css=input[name="telephone"]');
const checkbox = page.locator('css=input[type="checkbox"]');

await Email.fill('amara@gmail.com');
await telephone.fill('88877789');
await checkbox.click();

//5. xpaths

const password = page.locator('//input[@id="input-passwoprd"]');
const search = page.locator('//input[@placeholder="search" and @name="search"]');


})