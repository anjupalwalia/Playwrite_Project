import { test, expect } from '@playwright/test';
test('recorded student login', async ({ page }) => {
  await page.goto('/#login');
  await page.getByLabel('Email').fill('student@example.com');
  await page.getByLabel('Password').fill('Demo123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Student dashboard' })).toBeVisible();
});
test('navigate to Generating Tests from Writing Tests', async ({ page }) => {
  await page.goto('/#course/pw/writing-tests');
  await page.getByRole('link', { name: 'Generating Tests', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Generating Tests with Playwright' })).toBeVisible();
  await expect(page).toHaveURL(/#course\/pw\/generating-tests$/);
});
