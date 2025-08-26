import { test, expect } from '@playwright/test';

test.describe('User Profile End-to-End Tests', () => {
  test('User can view profile', async ({ page }) => {
    await page.goto('https://yourapp.com/login');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'TestPass123');
    await page.click('button[type="submit"]');
    await page.goto('https://yourapp.com/profile');
    await expect(page.locator('#username')).toHaveText('testUser');
  });

  test('User can update profile', async ({ page }) => {
    await page.goto('https://yourapp.com/login');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'TestPass123');
    await page.click('button[type="submit"]');
    await page.goto('https://yourapp.com/profile/edit');
    await page.fill('#username', 'updatedUser');
    await page.click('button[type="submit"]');
    await expect(page.locator('#username')).toHaveText('updatedUser');
  });
});