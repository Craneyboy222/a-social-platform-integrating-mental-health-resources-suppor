import { test, expect } from '@playwright/test';

test.describe('Authentication End-to-End Tests', () => {
  test('User can register', async ({ page }) => {
    await page.goto('https://yourapp.com/register');
    await page.fill('#username', 'testUser');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'TestPass123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('https://yourapp.com/dashboard');
  });

  test('User can login', async ({ page }) => {
    await page.goto('https://yourapp.com/login');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'TestPass123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('https://yourapp.com/dashboard');
  });

  test('User can logout', async ({ page }) => {
    await page.goto('https://yourapp.com/dashboard');
    await page.click('#logout');
    await expect(page).toHaveURL('https://yourapp.com/login');
  });
});