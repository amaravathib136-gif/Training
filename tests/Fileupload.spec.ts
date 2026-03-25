import { test, expect } from '@playwright/test';
test.only('Fileupload', async ({ page }) => {
 
    test.setTimeout(12000);
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
   page.setDefaultNavigationTimeout(6000);
//page.locator('//input[@id="filesToUpload"]').setInputFiles('C:/Users/SOAIS.DESKTOP-QOODOMD/Desktop/Playwright Training/tests/Free_Test_Data_100KB_PDF.pdf');
 //await page.waitForTimeout(3000);
 
 page.locator('//input[@id="filesToUpload"]').setInputFiles(['C:/Users/SOAIS/Desktop/Playwright Training/tests/Free_Test_Data_100KB_PDF 1.pdf',
  'C:/Users/SOAIS/Desktop/Playwright Training/tests/Free_Test_Data_100KB_PDF 2.pdf'])
 
 await page.waitForTimeout(3000);
 
})