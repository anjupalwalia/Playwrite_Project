import {courseNav} from './courseNav';
const code = (s: string) => `<pre><code>${s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</code></pre>`;
export const writing = () => `<div class="lesson-layout">${courseNav('writing-tests')}<article class="lesson-content"><small>GETTING STARTED · MODULE 02</small><h1>Writing Tests with Playwright</h1><p>Turn a business requirement into an automated check using the LearnHub application.</p><h2>1. Plan your scenario</h2><p>Use Arrange, Act and Assert: establish the starting state, perform a user interaction, then verify the outcome. Each test should have a clear purpose.</p><h2>2. Write your first test</h2><p>Create tests/course-search.spec.ts in VS Code. This example uses the baseURL already configured in LearnHub.</p>${code(`import { test, expect } from '@playwright/test';

test('student can find a Playwright course', async ({ page }) => {
  await page.goto('/#courses');
  await page.getByLabel('Search courses').fill('Playwright');
  await expect(page.getByRole('heading', {
    name: 'Playwright TypeScript'
  })).toBeVisible();
  await expect(page.getByRole('heading', {
    name: 'Selenium Java'
  })).toHaveCount(0);
});`)}<p>The page fixture provides a browser tab. The async function allows browser operations to be awaited in sequence.</p><h2>3. Navigate and interact</h2><p>Prefer accessible names and labels to fragile CSS paths. Playwright checks whether an action can be performed before interacting.</p>${code(`await page.goto('/#login');
await page.getByLabel('Email').fill('student@example.com');
await page.getByLabel('Password').fill('Demo123');
await page.getByRole('button', { name: 'Sign in' }).click();`)}<h3>Common actions</h3><div class="feature-grid"><section><h3>fill / press</h3><p>Enter text or send a keyboard key.</p></section><section><h3>click / hover</h3><p>Activate a control or move the pointer over it.</p></section><section><h3>check / uncheck</h3><p>Change a checkbox selection.</p></section><section><h3>selectOption / setInputFiles</h3><p>Choose a native select option or attach a file.</p></section></div><h2>4. Verify results with assertions</h2>${code(`await expect(page.getByRole('heading', {
  name: 'Student dashboard'
})).toBeVisible();
await expect(page).toHaveURL(/#dashboard$/);`)}<p>Web assertions retry until the expected condition is reached or the timeout expires. Use toHaveText for exact text, toContainText for partial text, toHaveValue for inputs, and toHaveCount for matching elements. Ordinary value comparisons such as expect(2 + 2).toBe(4) are synchronous.</p><h2>5. Keep tests independent</h2><p>Each test normally receives a fresh browser context, so cookies and browser storage from another test do not leak into it. Do not make one test depend on another test's login or enrollment.</p><h2>6. Organize tests with hooks</h2>${code(`import { test, expect } from '@playwright/test';

test.describe('Course search', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#courses');
  });

  test('matching course', async ({ page }) => {
    await page.getByLabel('Search courses').fill('Playwright');
    await expect(page.getByRole('heading', {
      name: 'Playwright TypeScript'
    })).toBeVisible();
  });

  test('no matching course', async ({ page }) => {
    await page.getByLabel('Search courses').fill('unknown-course');
    await expect(page.getByText('No courses found')).toBeVisible();
  });
});`)}<p>beforeEach and afterEach surround individual tests. beforeAll and afterAll run for the relevant group in each worker; they may run again if a worker restarts.</p><h2>7. Execute in VS Code</h2>${code('npx.cmd playwright test tests/course-search.spec.ts --headed\nnpx.cmd playwright test tests/course-search.spec.ts --debug\nnpx.cmd playwright show-report')}<h2>Practice assignment</h2><p>Write a negative login test using an incorrect password. Verify the error message and confirm that the dashboard is not displayed. Avoid fixed sleeps.</p><p>Technical reference: <a href="https://playwright.dev/docs/writing-tests" target="_blank" rel="noopener noreferrer">Official Playwright writing tests guide</a>.</p><a class="button" href="#course/pw/intro">Previous: Introduction</a> <a class="button" href="#course/pw/generating-tests">Next: Generating Tests</a></article></div>`;
