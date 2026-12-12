import {test,expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
test('valid login',async({page})=>{await new LoginPage(page).login('student@example.com','Demo123');await expect(page.getByRole('heading',{name:'Student dashboard'})).toBeVisible();});
test('invalid login',async({page})=>{await new LoginPage(page).login('student@example.com','Wrong123');await expect(page.getByRole('alert')).toHaveText('Invalid email or password');});
test('search course',async({page})=>{await page.goto('/#courses');await page.getByLabel('Search courses').fill('Playwright');await expect(page.getByRole('heading',{name:'Playwright TypeScript'})).toBeVisible();await expect(page.getByRole('heading',{name:'Selenium Java'})).toHaveCount(0);});
test('enroll and complete quiz',async({page})=>{await new LoginPage(page).login('student@example.com','Demo123');await page.goto('/#course/pw');await page.getByRole('button',{name:'Enroll now'}).click();await page.getByRole('radio',{name:'Yes'}).check();await page.getByRole('button',{name:'Submit quiz'}).click();await expect(page.getByRole('status')).toContainText('Quiz passed');await page.getByRole('link',{name:'Dashboard',exact:true}).click();await expect(page.getByText('100% complete')).toBeVisible();});
test('course API',async({request})=>{const response=await request.get('/api/courses');expect(response.ok()).toBeTruthy();expect(await response.json()).toEqual(expect.arrayContaining([expect.objectContaining({id:'pw'})]));});
test('register and logout',async({page})=>{await page.goto('/#register');await page.getByLabel('Email').fill('new@example.com');await page.getByLabel('Password').fill('Demo123');await page.getByRole('button',{name:'Create account'}).click();await expect(page.getByRole('heading',{name:'Student dashboard'})).toBeVisible();await page.getByRole('link',{name:'Logout'}).click();await expect(page.getByRole('link',{name:'Login',exact:true})).toBeVisible();});

test('Playwright introduction is accessible without login', async ({page}) => {
  await page.goto('/#course/pw');
  await page.getByRole('link', {name:'Introduction', exact:true}).click();
  await expect(page.getByRole('heading', {name:'Introduction to Playwright'})).toBeVisible();
  await expect(page.getByRole('heading', {name:'Your first LearnHub test'})).toBeVisible();
});

test('Writing Tests lesson navigation without login', async ({ page }) => {
  await page.goto('/#course/pw');
  await page.getByRole('link', { name: 'Writing Tests', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Writing Tests with Playwright' })).toBeVisible();
  await page.getByRole('link', { name: 'Introduction', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Introduction to Playwright' })).toBeVisible();
});
