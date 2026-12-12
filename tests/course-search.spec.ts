import { test, expect } from '@playwright/test';
test.describe('Course search', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/#courses'); });
  test('matching course', async ({ page }) => {
    await page.getByLabel('Search courses').fill('Playwright');
    await expect(page.getByRole('heading', { name: 'Playwright TypeScript' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Selenium Java' })).toHaveCount(0);
  });
  test('no matching course', async ({ page }) => {
    await page.getByLabel('Search courses').fill('unknown-course');
    await expect(page.getByText('No courses found')).toBeVisible();
  });
});
