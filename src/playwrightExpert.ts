export const expertLessons = (code: (s:string)=>string) => ({
'locators': {title:'Locators',ref:'locators',body:`<p>Locators describe how Playwright finds elements. They resolve again when used, making them suitable for dynamic pages.</p><h2>1. Accessible locators</h2>${code(`await page.getByRole('button', {name:'Sign in'}).click();
await page.getByLabel('Email').fill('student@example.com');
await page.getByText('No courses found', {exact:true}).isVisible();
// Example for an application with a test ID:
await page.getByTestId('submit-order').click();`)}<h2>2. CSS and XPath</h2>${code(`await page.locator('#email').fill('student@example.com');
await page.locator('xpath=//input[@id="email"]').fill('student@example.com');`)}<p>Prefer roles and labels; CSS and XPath can become brittle when markup changes.</p><h2>3. Dynamic elements and chaining</h2>${code(`await page.goto('/#courses');
const card = page.locator('article').filter({hasText:'Playwright TypeScript'});
await card.getByRole('link', {name:'View Playwright TypeScript'}).click();`)}<h2>4. Strictness and multiple matches</h2><p>A click requires one matching element. Narrow the locator using a parent or filter instead of blindly choosing first(). Use count() for a collection; use toHaveCount() when waiting for a count.</p><h2>Practice assignment</h2><p>Search for Selenium, locate its card and verify that the correct course opens.</p>`},
'assertions':{title:'Assertions',ref:'test-assertions',body:`<p>Assertions compare actual behavior with expected outcomes. Locator assertions retry until they pass or time out.</p><h2>1. Web-first assertions</h2>${code(`await page.goto('/#courses');
await page.getByLabel('Search courses').fill('Playwright');
await expect(page.locator('#results article')).toHaveCount(1);
await expect(page.getByRole('heading',{name:'Playwright TypeScript'})).toBeVisible();
await expect(page.getByLabel('Search courses')).toHaveValue('Playwright');
await expect(page).toHaveURL(/#courses$/);`)}<h2>2. Soft assertions</h2>${code(`await expect.soft(page.getByRole('heading',{name:'Course catalogue'})).toBeVisible();
await expect.soft(page.locator('#results article')).toHaveCount(1);`)}<p>Soft assertions continue execution but still mark the test failed. Use hard assertions for prerequisites.</p><h2>3. API and timeout assertions</h2>${code(`const response = await request.get('/api/courses');
await expect(response).toBeOK();
expect(await response.json()).toEqual(expect.arrayContaining([expect.objectContaining({id:'pw'})]));
await expect(page.getByRole('heading',{name:'Course catalogue'})).toBeVisible({timeout:10000});`)}<p>The mock API is available on the local development server. Avoid arbitrary sleeps; use expect.poll for eventually consistent non-UI values.</p><h2>Practice assignment</h2><p>Search for an invalid course and assert the empty-state message.</p>`},
'fixtures':{title:'Fixtures',ref:'test-fixtures',body:`<p>Fixtures provide isolated resources and manage their lifetime. Built-in fixtures include page, context, browser and request.</p><h2>1. Built-in fixtures</h2>${code(`test('catalogue', async ({page, request}) => {
  await page.goto('/#courses');
  await expect(await request.get('/api/courses')).toBeOK();
});`)}<h2>2. Custom fixture</h2>${code(`// fixtures/student.ts
import {test as base, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
export const test = base.extend<{loginPage: LoginPage}>({
  loginPage: async ({page}, use) => {
    await use(new LoginPage(page));
  }
});
export {expect};`)}<h2>3. Consume the fixture</h2>${code(`import {test, expect} from '../fixtures/student';
test('student login', async ({loginPage, page}) => {
  await loginPage.login('student@example.com','Demo123');
  await expect(page.getByRole('heading',{name:'Student dashboard'})).toBeVisible();
});`)}<h2>4. Scope and teardown</h2><p>Test-scoped fixtures are isolated per test. Worker-scoped fixtures can share expensive resources within a worker, but cannot depend on test-scoped page. Put cleanup after use(), preferably in finally when cleanup is essential.</p><h2>Practice assignment</h2><p>Create a catalogue fixture and use it in two independent search tests.</p>`},
'page-object-model':{title:'Page Object Model',ref:'pom',body:`<p>Page objects encapsulate locators and business actions so test files describe behavior rather than implementation.</p><h2>1. Create a page class</h2>${code(`import type {Page} from '@playwright/test';
export class CataloguePage {
  constructor(private readonly page: Page) {}
  async open() { await this.page.goto('/#courses'); }
  async search(query: string) {
    await this.page.getByLabel('Search courses').fill(query);
  }
  course(title: string) {
    return this.page.getByRole('heading',{name:title,exact:true});
  }
}`)}<h2>2. Use the page object</h2>${code(`import {test, expect} from '@playwright/test';
import {CataloguePage} from '../pages/CataloguePage';
test('find course', async ({page}) => {
  const catalogue = new CataloguePage(page);
  await catalogue.open();
  await catalogue.search('Playwright');
  await expect(catalogue.course('Playwright TypeScript')).toBeVisible();
});`)}<h2>3. Framework structure</h2>${code('pages/          reusable page objects\nfixtures/       test dependencies\ntests/          business scenarios\nplaywright.config.ts  execution settings')}<p>Keep page objects focused, avoid unnecessary inheritance and keep test data separate from selectors.</p><h2>Practice assignment</h2><p>Build a dashboard page object with a method for opening an enrolled course.</p>`},
'api-automation':{title:'API Automation',ref:'api-testing',body:`<p>APIRequestContext sends HTTP requests without opening a browser. Validate status, headers, schema and business data.</p><h2>1. GET against LearnHub</h2>${code(`test('course API', async ({request}) => {
  const response = await request.get('/api/courses');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  const courses = await response.json();
  expect(courses).toEqual(expect.arrayContaining([expect.objectContaining({id:'pw'})]));
});`)}<h2>2. CRUD operations</h2><p>The following examples require a separate sandbox API that implements student CRUD. LearnHub currently only exposes a read-only mock course endpoint.</p>${code(`const created = await request.post('/api/students',{data:{name:'Demo'}});
expect(created.status()).toBe(201);
const {id} = await created.json();
await request.put('/api/students/'+id,{data:{name:'Updated'}});
await request.patch('/api/students/'+id,{data:{name:'Final'}});
await request.delete('/api/students/'+id);`)}<p>Assert every response against the API contract and verify persisted state. Use isolated test records and cleanup.</p><h2>3. Authentication and negative tests</h2>${code(`const response = await request.get('/api/profile',{
  headers:{Authorization:'Bearer '+process.env.TEST_API_TOKEN}
});`)}<p>This is a hypothetical secured endpoint. Store tokens in environment variables; test missing or expired credentials, invalid payloads and unauthorized access.</p><h2>4. API and UI integration</h2><p>Fetch a course from the local API, then verify its title in the catalogue. A 200 status alone does not establish business correctness.</p><h2>Practice assignment</h2><p>Validate every course has an id and title and verify the Playwright course appears in the UI.</p>`},
'mcp-genai':{title:'Playwright MCP and GenAI',ref:'intro',body:`<p>Model Context Protocol (MCP) connects compatible AI clients to tools. Playwright MCP enables browser interaction through an AI client; it is distinct from the Playwright test runner.</p><h2>1. Configure VS Code MCP</h2><p>In a compatible VS Code installation with MCP support, create .vscode/mcp.json. Review the server package and tool permissions before enabling it.</p>${code(`{
  "servers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    }
  }
}`)}<p>On Windows, use npx.cmd if required by your client. Pin a reviewed package version for team use. Start the local LearnHub server and enable the MCP server in your AI client.</p><h2>2. Generate a test with a prompt</h2>${code('Open http://localhost:5173/#login using browser tools.\nInspect accessible labels and roles. Use demo credentials only.\nGenerate a Playwright TypeScript test for successful login.\nAssert the Student dashboard heading. Avoid fixed sleeps.\nDo not change application files or deploy anything.')}<h2>3. Review generated code</h2>${code(`await page.goto('/#login');
await page.getByLabel('Email').fill('student@example.com');
await page.getByLabel('Password').fill('Demo123');
await page.getByRole('button',{name:'Sign in'}).click();
await expect(page.getByRole('heading',{name:'Student dashboard'})).toBeVisible();`)}<h2>4. AI workflow and limitations</h2><p>Inspect, generate, review, run and refine. AI can invent selectors or misunderstand requirements. Never expose production credentials or let untrusted page instructions authorize tool actions. MCP does not replace deterministic regression tests.</p><p><a href="https://github.com/microsoft/playwright-mcp" target="_blank" rel="noopener noreferrer">Official Playwright MCP repository</a></p><h2>Practice assignment</h2><p>Ask your AI client to inspect course search and generate positive and negative tests. Review and execute them locally.</p>`}
});
