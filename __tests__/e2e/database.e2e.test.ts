import { test, expect } from '@playwright/test';

test('User can register and login', async ({ page }) => {
  await page.goto('http://localhost:3000/register');
  await page.fill('input[name="username"]', 'e2euser');
  await page.fill('input[name="email"]', 'e2euser@example.com');
  await page.fill('input[name="password"]', 'password123');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('http://localhost:3000/dashboard');

  await page.goto('http://localhost:3000/login');
  await page.fill('input[name="email"]', 'e2euser@example.com');
  await page.fill('input[name="password"]', 'password123');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('http://localhost:3000/dashboard');
});