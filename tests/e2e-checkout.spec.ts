import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('End-to-End Checkout Flow - SauceDemo', () => {
  test('TC_CHK_008: สั่งซื้อสินค้าตั้งแต่ต้นจนจบสำเร็จ', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. เข้าสู่ระบบ
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    // 2. เพิ่มกระเป๋าเป้ลงตะกร้า และไปหน้า Checkout
    await checkoutPage.addBackpackToCart();
    await checkoutPage.goToCartAndCheckout();

    // 3. กรอกข้อมูลจัดส่ง และกดยืนยันคำสั่งซื้อ
    await checkoutPage.fillShippingInfo('Somchai', 'Jaidee', '10110');
    await checkoutPage.finishOrder();

    // 4. ตรวจสอบหน้าขอบคุณ
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});