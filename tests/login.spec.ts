import { test, expect } from '@playwright/test';

test.describe('Authentication Tests - SauceDemo', () => {

  test('TC_AUTH_001: Login ด้วยบัญชีมาตรฐานที่ถูกต้อง', async ({ page }) => {
    // 1. เปิดเว็บ SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // 2. กรอก Username และ Password
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 3. กดปุ่ม Login
    await page.locator('[data-test="login-button"]').click();

    // 4. ตรวจสอบผลลัพธ์ (Expected Result)
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC_AUTH_002: Login ด้วยบัญชีที่ถูกระงับ (Locked out)', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // ตรวจสอบข้อความแจ้งเตือน Error
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Sorry, this user has been locked out.');
  });

});