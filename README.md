# 🛒 SauceDemo - E2E Automated Testing (Playwright + TypeScript)

![Playwright Tests](https://github.com/moozzxx/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)

โปรเจกต์ทดสอบระบบ E-Commerce ([SauceDemo](https://www.saucedemo.com/)) แบบอัตโนมัติ โดยใช้โครงสร้าง **Page Object Model (POM)** เพื่อความเป็นระเบียบและง่ายต่อการดูแลรักษา พร้อมระบบรันเทสอัตโนมัติผ่าน **GitHub Actions (CI/CD)**

## 🛠️ Tech Stack
- **Framework:** Playwright
- **Language:** TypeScript
- **Design Pattern:** Page Object Model (POM)
- **CI/CD:** GitHub Actions

## 📂 Project Structure
- `pages/` : เก็บ Locator และ Method ของแต่ละหน้าเว็บ (`LoginPage.ts`, `CheckoutPage.ts`)
- `tests/` : เก็บไฟล์ Test Script (`login.spec.ts`, `e2e-checkout.spec.ts`)
- `.github/workflows/` : ไฟล์ตั้งค่า Automated Pipeline บน GitHub Actions

## 📋 Test Coverage
- **Authentication:** ทดสอบการ Login ด้วยบัญชีมาตรฐาน และบัญชีที่ถูกระงับ (`locked_out_user`)
- **End-to-End Checkout:** ทดสอบการเข้าสู่ระบบ, เพิ่มสินค้าลงตะกร้า, กรอกข้อมูลจัดส่ง, และยืนยันคำสั่งซื้อสำเร็จ
- 🔗 [Manual Test Cases & Bug Report (Google Sheets)](https://docs.google.com/spreadsheets/d/1CCRCcpTOSYPFq72beLiUJ-mnzDeCGZk0sytJzID0EWM/edit?usp=sharing)

## 🚀 How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Install Playwright Chromium browser (for first-time setup):
   ```bash
   npx playwright install chromium
   ```
3. Run tests (headed mode):
   ```bash
   npx playwright test --project=chromium --headed
   ```
4. View HTML Report:
   ```bash
   npx playwright show-report
   ```
