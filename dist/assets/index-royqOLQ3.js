(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const n of t)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function r(t){const n={};return t.integrity&&(n.integrity=t.integrity),t.referrerPolicy&&(n.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?n.credentials="include":t.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(t){if(t.ep)return;t.ep=!0;const n=r(t);fetch(t.href,n)}})();const c=[["intro","Introduction to Selenium","Selenium WebDriver controls real browsers through browser drivers. Selenium Grid distributes sessions; Selenium IDE records interactions. Use Selenium 4 and Java 17 for this course.",`WebDriver driver = new ChromeDriver();
try {
    driver.get("http://localhost:5173");
    System.out.println(driver.getTitle());
} finally { driver.quit(); }`,"Launch LearnHub and print its title."],["setup","Java and Maven Setup","Install JDK 17, Maven and IntelliJ IDEA or VS Code. Create a Maven project and add Selenium Java as a dependency. Selenium Manager can resolve compatible drivers when needed. The version below is a reproducible example, not a latest-version claim.",`java -version
mvn -version

<dependency>
  <groupId>org.seleniumhq.selenium</groupId>
  <artifactId>selenium-java</artifactId>
  <version>4.27.0</version>
</dependency>`,"Add the dependency inside pom.xml dependencies and run mvn test."],["webdriver","Browser Commands","Use get to open a URL, navigate to move through history, close to close one window and quit to end the entire session.",`driver.get("http://localhost:5173");
driver.manage().window().maximize();
driver.navigate().refresh();
System.out.println(driver.getCurrentUrl());`,"Open the catalogue and return to the homepage."],["locators","Locators and XPath","Prefer stable IDs or CSS selectors. XPath is useful for relationships between elements. findElements returns a list that can be empty.",`driver.findElement(By.id("search")).sendKeys("Selenium");
List<WebElement> links = driver.findElements(By.cssSelector("a"));
WebElement course = driver.findElement(By.xpath("//h2[contains(., 'Selenium')]"));`,"Open the course catalogue and locate the Selenium card."],["elements","Web Elements and Forms","Use sendKeys for text, click for buttons, and getText for visible text. Select works with native select elements, not custom dropdowns.",`WebElement email = driver.findElement(By.id("email"));
email.clear();
email.sendKeys("student@example.com");
// For a native select on a practice page:
new Select(driver.findElement(By.id("country"))).selectByVisibleText("India");`,"Practise filling the LearnHub login form."],["waits","Implicit and Explicit Waits","Explicit waits poll for a specific condition. Avoid mixing implicit and explicit waits because timing becomes difficult to predict.",`WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.elementToBeClickable(By.id("enroll"))).click();`,"Wait for the enrollment button on the course overview."],["windows","Alerts, Frames and Windows","Switch context before interacting with a frame or alert. Save the original window handle before opening a new tab. These examples assume a practice page with an alert and frame.",`driver.switchTo().alert().accept();
driver.switchTo().frame("payment-frame");
driver.switchTo().defaultContent();
String original = driver.getWindowHandle();
driver.switchTo().newWindow(WindowType.TAB);
driver.close();
driver.switchTo().window(original);`,"Create a practice HTML page containing an iframe and alert."],["actions","Actions and JavaScript","Actions builds keyboard and mouse gestures. Prefer ordinary WebDriver interactions before using JavaScript execution.",`new Actions(driver).moveToElement(element).perform();
new Actions(driver).doubleClick(element).perform();
((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView(true)", element);`,"Practise hovering over a menu on a sample page."],["testng","TestNG and Assertions","Use TestNG annotations to manage test lifecycle and assertions to verify outcomes. Add TestNG as a test dependency.",`@Test
public void homeTitle() {
    driver.get("http://localhost:5173");
    Assert.assertTrue(driver.findElement(By.tagName("h1")).isDisplayed());
}`,"Add a negative login test and assert the error message."],["pom","Page Object Model","Keep locators and page actions in page classes; keep scenario assertions in tests. Inject the driver instead of creating a new session in each page.",`class LoginPage {
    private final WebDriver driver;
    LoginPage(WebDriver driver) { this.driver = driver; }
    void login(String email, String password) {
        driver.findElement(By.id("email")).sendKeys(email);
        driver.findElement(By.id("password")).sendKeys(password);
        driver.findElement(By.cssSelector("form button")).click();
    }
}`,"Create a CataloguePage class with a search method."],["data","Data Driven Testing","Separate test data from test logic. TestNG DataProvider can execute a test with several input sets; CSV can be read using a suitable parser.",`@DataProvider
public Object[][] credentials() {
    return new Object[][] {
        {"student@example.com", "Demo123"},
        {"invalid@example.com", "wrong123"}
    };
}`,"Use the data provider in a login test and verify each expected result."],["grid","Selenium Grid and Parallel Execution","Grid routes RemoteWebDriver sessions to available nodes. Start a Grid server separately. Give each parallel test its own driver and always quit it.",`WebDriver driver = new RemoteWebDriver(
    URI.create("http://localhost:4444").toURL(),
    new ChromeOptions());`,"Run independent browser sessions against a local Grid."],["cicd","Framework, Reporting and CI/CD","Organize page objects, tests and utilities separately. Capture failure screenshots, publish reports and run Maven tests in CI after starting the application under test.",`File screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
Files.copy(screenshot.toPath(), Path.of("failure.png"), StandardCopyOption.REPLACE_EXISTING);

// CI terminal command:
// mvn test`,"Create a Jenkins pipeline that runs tests and publishes Surefire reports."],["interview","Interview Questions and Practice","How do you handle stale elements? Locate again after a DOM update. How do you reduce flaky tests? Use stable locators, explicit waits and isolated test data. How do you handle parallel tests? Keep sessions independent.",`WebElement status = new WebDriverWait(driver, Duration.ofSeconds(10))
    .until(ExpectedConditions.visibilityOfElementLocated(By.id("status")));`,"Explain how you would automate a payment approval journey and verify its result."]],E=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function L(e=""){return`<aside class="lesson-nav"><strong>SELENIUM WITH JAVA</strong><a href="#course/sel">Course overview & quiz</a>${c.map(([a,r])=>`<a href="#course/sel/${a}"${a===e?' class="active" aria-current="page"':""}>${r}</a>`).join("")}</aside>`}function B(e){const a=c.findIndex(([i])=>e===`course/sel/${i}`);if(a<0)return;const[,r,s,t,n]=c[a];return`<div class="lesson-layout">${L(c[a][0])}<article class="lesson-content"><small>SELENIUM WITH JAVA · MODULE ${a+1}</small><h1>${r}</h1><h2>Concept</h2><p>${s}</p><h2>Example</h2><p>Illustrative snippet; add the appropriate Java imports, driver setup and practice page as needed.</p><pre><code>${E(t)}</code></pre><h2>Practice assignment</h2><p>${n}</p><p>Reference: <a href="https://www.tutorialspoint.com/selenium/selenium_with_java_tutorial.htm" target="_blank" rel="noopener noreferrer">TutorialsPoint</a> · <a href="https://www.selenium.dev/documentation/" target="_blank" rel="noopener noreferrer">Selenium documentation</a></p><a class="button" href="#course/sel${a+1<c.length?"/"+c[a+1][0]:""}">${a+1<c.length?"Next: "+c[a+1][1]:"Course overview & quiz"}</a></article></div>`}const T=[{name:"YouTube",url:"https://www.youtube.com/@anjuautomationlab",action:"Watch tutorials and subscribe",icon:'<rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="m10 9 6 3-6 3z" fill="white"/>'},{name:"Facebook",url:"https://www.facebook.com/profile.php?id=61588820474789",action:"Follow updates and tutorials",icon:'<path fill="currentColor" d="M14 22v-9h3l.5-4H14V7c0-1 .4-2 2-2h2V2h-3c-4 0-5 2-5 5v2H7v4h3v9z"/>'},{name:"Instagram",url:"https://www.instagram.com/anjukiduniya2026/",action:"Follow automation tips",icon:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>'}];function R(e=!1){return`<div class="social-links">${T.filter(a=>e||a.name!=="Instagram").map(a=>`<a class="social-link ${a.name.toLowerCase()}" href="${a.url}" target="_blank" rel="noopener noreferrer" aria-label="Duniya Anju Ki on ${a.name}"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">${a.icon}</svg>${e?"":a.name}</a>`).join("")}</div>`}function D(){return`<section class="hero"><small>VIDEO LEARNING</small><h1>Duniya Anju Ki</h1><p>Explore video tutorials and automation updates on our official social channels.</p>${R()}</section><h2>Learn with us</h2><div class="grid">${T.filter(e=>e.name!=="Instagram").map(e=>`<article><h2>${e.name}</h2><p>${e.action}</p><a class="button" href="${e.url}" target="_blank" rel="noopener noreferrer">Visit ${e.name}</a></article>`).join("")}</div><p><a href="#course/pw/intro">Continue Playwright with TypeScript</a></p>`}function I(){return`<div class="follow-buttons">${T.map(e=>`<a class="follow-button ${e.name.toLowerCase()}" href="${e.url}${e.name==="YouTube"?"?sub_confirmation=1":""}" target="_blank" rel="noopener noreferrer" aria-label="${e.name==="YouTube"?"Subscribe on":"Follow on"} ${e.name}"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">${e.icon}</svg>${e.name==="YouTube"?"Subscribe on YouTube":"Follow on "+e.name}</a>`).join("")}</div>`}function H(){const e=document.querySelector("#messenger-widget");e.innerHTML=`<section id="messenger-panel" class="messenger-panel" aria-label="LearnHub support" hidden><h2>LearnHub support</h2><p>Hi! Have a question about our courses or automation tutorials? Send Anju a message on Messenger.</p><a class="messenger-open" href="https://m.me/61588820474789" target="_blank" rel="noopener noreferrer">Open Messenger</a><h3>Follow Duniya Anju Ki</h3><p>Join our learning community for tutorials and automation tips.</p>${I()}<p class="messenger-note">Messenger opens in a new tab. Replies are handled on Facebook.</p></section><button type="button" class="messenger-toggle" aria-label="Chat with Anju on Messenger" aria-expanded="false" aria-controls="messenger-panel"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.5 2 2 6 2 11c0 2.9 1.4 5.4 3.7 7.1V22l3.5-2a11 11 0 0 0 2.8.4c5.5 0 10-4 10-9.2S17.5 2 12 2z"/><path fill="#0866ff" d="m5.5 14 5-5.3 3 2.8 5-2.8-5 5.4-3-2.8z"/></svg></button>`;const a=e.querySelector("button"),r=e.querySelector("section");function s(t){r.hidden=!t,a.setAttribute("aria-expanded",String(t))}a.addEventListener("click",()=>s(r.hidden)),e.addEventListener("keydown",t=>{t.key==="Escape"&&(s(!1),a.focus())})}const j=[["intro","Introduction"],["writing-tests","Writing Tests"],["generating-tests","Generating Tests"],["running-debugging","Running and Debugging Tests"],["trace-viewer","Trace Viewer"],["ci-cd","Setting up CI/CD"],["vscode-integration","VS Code Integration"],["locators","Locators"],["assertions","Assertions"],["fixtures","Fixtures"],["page-object-model","Page Object Model"],["api-automation","API Automation"],["mcp-genai","Playwright MCP and GenAI"],["video-tutorials","Video Tutorials"],["","Course overview & quiz"]];function w(e,a=!0){const r=j.map(([s,t])=>`<a href="#course/pw${s?"/"+s:""}"${s===e?' class="active" aria-current="page"':""}>${t}</a>`).join("");return a?`<aside class="lesson-nav"><strong>PLAYWRIGHT WITH TYPESCRIPT</strong>${r}</aside>`:`<nav class="course-tabs" aria-label="Course sections">${r}</nav>`}const q=e=>({locators:{title:"Locators",ref:"locators",body:`<p>Locators describe how Playwright finds elements. They resolve again when used, making them suitable for dynamic pages.</p><h2>1. Accessible locators</h2>${e(`await page.getByRole('button', {name:'Sign in'}).click();
await page.getByLabel('Email').fill('student@example.com');
await page.getByText('No courses found', {exact:true}).isVisible();
// Example for an application with a test ID:
await page.getByTestId('submit-order').click();`)}<h2>2. CSS and XPath</h2>${e(`await page.locator('#email').fill('student@example.com');
await page.locator('xpath=//input[@id="email"]').fill('student@example.com');`)}<p>Prefer roles and labels; CSS and XPath can become brittle when markup changes.</p><h2>3. Dynamic elements and chaining</h2>${e(`await page.goto('/#courses');
const card = page.locator('article').filter({hasText:'Playwright TypeScript'});
await card.getByRole('link', {name:'View Playwright TypeScript'}).click();`)}<h2>4. Strictness and multiple matches</h2><p>A click requires one matching element. Narrow the locator using a parent or filter instead of blindly choosing first(). Use count() for a collection; use toHaveCount() when waiting for a count.</p><h2>Practice assignment</h2><p>Search for Selenium, locate its card and verify that the correct course opens.</p>`},assertions:{title:"Assertions",ref:"test-assertions",body:`<p>Assertions compare actual behavior with expected outcomes. Locator assertions retry until they pass or time out.</p><h2>1. Web-first assertions</h2>${e(`await page.goto('/#courses');
await page.getByLabel('Search courses').fill('Playwright');
await expect(page.locator('#results article')).toHaveCount(1);
await expect(page.getByRole('heading',{name:'Playwright TypeScript'})).toBeVisible();
await expect(page.getByLabel('Search courses')).toHaveValue('Playwright');
await expect(page).toHaveURL(/#courses$/);`)}<h2>2. Soft assertions</h2>${e(`await expect.soft(page.getByRole('heading',{name:'Course catalogue'})).toBeVisible();
await expect.soft(page.locator('#results article')).toHaveCount(1);`)}<p>Soft assertions continue execution but still mark the test failed. Use hard assertions for prerequisites.</p><h2>3. API and timeout assertions</h2>${e(`const response = await request.get('/api/courses');
await expect(response).toBeOK();
expect(await response.json()).toEqual(expect.arrayContaining([expect.objectContaining({id:'pw'})]));
await expect(page.getByRole('heading',{name:'Course catalogue'})).toBeVisible({timeout:10000});`)}<p>The mock API is available on the local development server. Avoid arbitrary sleeps; use expect.poll for eventually consistent non-UI values.</p><h2>Practice assignment</h2><p>Search for an invalid course and assert the empty-state message.</p>`},fixtures:{title:"Fixtures",ref:"test-fixtures",body:`<p>Fixtures provide isolated resources and manage their lifetime. Built-in fixtures include page, context, browser and request.</p><h2>1. Built-in fixtures</h2>${e(`test('catalogue', async ({page, request}) => {
  await page.goto('/#courses');
  await expect(await request.get('/api/courses')).toBeOK();
});`)}<h2>2. Custom fixture</h2>${e(`// fixtures/student.ts
import {test as base, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
export const test = base.extend<{loginPage: LoginPage}>({
  loginPage: async ({page}, use) => {
    await use(new LoginPage(page));
  }
});
export {expect};`)}<h2>3. Consume the fixture</h2>${e(`import {test, expect} from '../fixtures/student';
test('student login', async ({loginPage, page}) => {
  await loginPage.login('student@example.com','Demo123');
  await expect(page.getByRole('heading',{name:'Student dashboard'})).toBeVisible();
});`)}<h2>4. Scope and teardown</h2><p>Test-scoped fixtures are isolated per test. Worker-scoped fixtures can share expensive resources within a worker, but cannot depend on test-scoped page. Put cleanup after use(), preferably in finally when cleanup is essential.</p><h2>Practice assignment</h2><p>Create a catalogue fixture and use it in two independent search tests.</p>`},"page-object-model":{title:"Page Object Model",ref:"pom",body:`<p>Page objects encapsulate locators and business actions so test files describe behavior rather than implementation.</p><h2>1. Create a page class</h2>${e(`import type {Page} from '@playwright/test';
export class CataloguePage {
  constructor(private readonly page: Page) {}
  async open() { await this.page.goto('/#courses'); }
  async search(query: string) {
    await this.page.getByLabel('Search courses').fill(query);
  }
  course(title: string) {
    return this.page.getByRole('heading',{name:title,exact:true});
  }
}`)}<h2>2. Use the page object</h2>${e(`import {test, expect} from '@playwright/test';
import {CataloguePage} from '../pages/CataloguePage';
test('find course', async ({page}) => {
  const catalogue = new CataloguePage(page);
  await catalogue.open();
  await catalogue.search('Playwright');
  await expect(catalogue.course('Playwright TypeScript')).toBeVisible();
});`)}<h2>3. Framework structure</h2>${e(`pages/          reusable page objects
fixtures/       test dependencies
tests/          business scenarios
playwright.config.ts  execution settings`)}<p>Keep page objects focused, avoid unnecessary inheritance and keep test data separate from selectors.</p><h2>Practice assignment</h2><p>Build a dashboard page object with a method for opening an enrolled course.</p>`},"api-automation":{title:"API Automation",ref:"api-testing",body:`<p>APIRequestContext sends HTTP requests without opening a browser. Validate status, headers, schema and business data.</p><h2>1. GET against LearnHub</h2>${e(`test('course API', async ({request}) => {
  const response = await request.get('/api/courses');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  const courses = await response.json();
  expect(courses).toEqual(expect.arrayContaining([expect.objectContaining({id:'pw'})]));
});`)}<h2>2. CRUD operations</h2><p>The following examples require a separate sandbox API that implements student CRUD. LearnHub currently only exposes a read-only mock course endpoint.</p>${e(`const created = await request.post('/api/students',{data:{name:'Demo'}});
expect(created.status()).toBe(201);
const {id} = await created.json();
await request.put('/api/students/'+id,{data:{name:'Updated'}});
await request.patch('/api/students/'+id,{data:{name:'Final'}});
await request.delete('/api/students/'+id);`)}<p>Assert every response against the API contract and verify persisted state. Use isolated test records and cleanup.</p><h2>3. Authentication and negative tests</h2>${e(`const response = await request.get('/api/profile',{
  headers:{Authorization:'Bearer '+process.env.TEST_API_TOKEN}
});`)}<p>This is a hypothetical secured endpoint. Store tokens in environment variables; test missing or expired credentials, invalid payloads and unauthorized access.</p><h2>4. API and UI integration</h2><p>Fetch a course from the local API, then verify its title in the catalogue. A 200 status alone does not establish business correctness.</p><h2>Practice assignment</h2><p>Validate every course has an id and title and verify the Playwright course appears in the UI.</p>`},"mcp-genai":{title:"Playwright MCP and GenAI",ref:"intro",body:`<p>Model Context Protocol (MCP) connects compatible AI clients to tools. Playwright MCP enables browser interaction through an AI client; it is distinct from the Playwright test runner.</p><h2>1. Configure VS Code MCP</h2><p>In a compatible VS Code installation with MCP support, create .vscode/mcp.json. Review the server package and tool permissions before enabling it.</p>${e(`{
  "servers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    }
  }
}`)}<p>On Windows, use npx.cmd if required by your client. Pin a reviewed package version for team use. Start the local LearnHub server and enable the MCP server in your AI client.</p><h2>2. Generate a test with a prompt</h2>${e(`Open http://localhost:5173/#login using browser tools.
Inspect accessible labels and roles. Use demo credentials only.
Generate a Playwright TypeScript test for successful login.
Assert the Student dashboard heading. Avoid fixed sleeps.
Do not change application files or deploy anything.`)}<h2>3. Review generated code</h2>${e(`await page.goto('/#login');
await page.getByLabel('Email').fill('student@example.com');
await page.getByLabel('Password').fill('Demo123');
await page.getByRole('button',{name:'Sign in'}).click();
await expect(page.getByRole('heading',{name:'Student dashboard'})).toBeVisible();`)}<h2>4. AI workflow and limitations</h2><p>Inspect, generate, review, run and refine. AI can invent selectors or misunderstand requirements. Never expose production credentials or let untrusted page instructions authorize tool actions. MCP does not replace deterministic regression tests.</p><p><a href="https://github.com/microsoft/playwright-mcp" target="_blank" rel="noopener noreferrer">Official Playwright MCP repository</a></p><h2>Practice assignment</h2><p>Ask your AI client to inspect course search and generate positive and negative tests. Review and execute them locally.</p>`}}),o=e=>`<pre><code>${e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</code></pre>`,$={"running-debugging":{title:"Running and Debugging Tests",ref:"running-tests",body:`
<p>Execute a single scenario or an entire regression suite, then investigate failures systematically.</p>
<h2>1. Run tests from the terminal</h2>${o(`npx.cmd playwright test
npx.cmd playwright test tests/generated-login.spec.ts --headed
npx.cmd playwright test --project=chromium
npx.cmd playwright test --grep "login"
npx.cmd playwright test --workers=4`)}
<p>Headless mode is the default. Headed mode opens a visible browser. Workers control concurrent test processes; choose a count appropriate for your machine and test data.</p>
<h2>2. Interactive UI mode</h2>${o("npx.cmd playwright test --ui")}<p>Select a test, run it and inspect each action, locator and snapshot. UI mode is useful for iterative development.</p>
<h2>3. Debug with Inspector</h2>${o("npx.cmd playwright test tests/generated-login.spec.ts --debug")}<p>Step through actions and inspect locators. To pause at a specific point, add the following temporarily:</p>${o(`await page.goto('/#login');
await page.pause();
await page.getByLabel('Email').fill('student@example.com');`)}
<h2>4. Investigate failures and retries</h2>${o(`npx.cmd playwright test --retries=2
npx.cmd playwright test --last-failed
npx.cmd playwright show-report`)}<p>Check assertion messages, screenshots, traces and test data before changing timeouts. A test that passes only on retry is flaky; retries do not fix its root cause.</p>
<h2>Practice assignment</h2><p>Temporarily change the expected dashboard heading in the generated login test. Run in debug mode, inspect the mismatch, restore the assertion and rerun.</p>`},"trace-viewer":{title:"Trace Viewer",ref:"trace-viewer",body:`<p>A trace is a diagnostic recording of test actions, snapshots and supporting browser activity.</p><h2>1. Capture a trace</h2>${o(`// playwright.config.ts, inside use
trace: 'retain-on-failure'
// Alternative: 'on-first-retry'`)}<p>LearnHub already retains traces for failed tests. To capture every test for a local investigation:</p>${o("npx.cmd playwright test --trace on")}
<h2>2. Open the trace</h2>${o(`npx.cmd playwright show-report
# Or open a trace file directly:
npx.cmd playwright show-trace "test-results/path-to-test/trace.zip"`)}<p>Replace the example path with the actual trace.zip path. In the HTML report, select a test and open its trace attachment.</p><h2>3. Understand the viewer</h2><p><strong>Actions:</strong> inspect locators, timing and errors. <strong>Snapshots:</strong> compare the page before and after an action. <strong>Network:</strong> inspect requests and responses. <strong>Console:</strong> review browser errors. <strong>Source:</strong> locate the failing test line.</p><h2>4. Diagnose a login failure</h2><p>Check whether the email and password fields were filled, whether the sign-in action occurred, and whether the dashboard heading appeared. LearnHub uses browser storage for login, so a login API request is not expected.</p><h2>5. Protect trace data</h2><p>Traces can contain credentials, page content and request data. Use demo accounts, restrict artifact access and avoid publishing sensitive traces.</p><h2>Practice assignment</h2><p>Capture a trace of the course search test, inspect its fill action and final assertion, and identify the relevant DOM snapshot.</p>`},"ci-cd":{title:"Setting up CI/CD",ref:"ci",body:`<p>Continuous integration runs automated checks on code changes. Continuous delivery prepares verified changes for release.</p><h2>1. GitHub Actions</h2><p>The project already includes .github/workflows/playwright.yml. Push the repository to GitHub to run tests on pushes and pull requests.</p>${o(`name: Playwright tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm install
      - run: npx playwright install --with-deps chromium
      - run: npm test
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/`)}<p>Commit a package-lock.json generated by npm install and switch to npm ci for reproducible installs. Review the Actions tab and download the report artifact.</p><h2>2. Jenkins pipeline</h2><p>Example for a Linux Jenkins agent with Node.js 22 and browser system dependencies installed:</p>${o(`pipeline {
  agent any
  stages {
    stage('Install') { steps { sh 'npm ci'; sh 'npx playwright install chromium' } }
    stage('Test') { steps { sh 'npm test' } }
  }
  post { always { archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true } }
}`)}<p>Commit the lockfile before using this pipeline. On a Windows agent use bat instead of sh. The Playwright webServer configuration starts LearnHub for the tests.</p><h2>3. Quality gates and deployment</h2><p>Require passing tests before merging. Keep deployment separate from the test job and store deployment credentials in CI secrets. The mock course API currently runs only on the Vite development server.</p><h2>Practice assignment</h2><p>Push a branch to GitHub, inspect the workflow run, download its HTML report and investigate any failed test.</p>`},"vscode-integration":{title:"VS Code Integration",ref:"getting-started-vscode",body:`<p>Run, record and debug Playwright tests directly from Visual Studio Code.</p><h2>1. Install the extension</h2><p>Open Extensions (Ctrl+Shift+X), search for Playwright Test for VSCode by Microsoft, and install it. Open the LearnHub folder containing playwright.config.ts.</p>${o(`npm.cmd install
npx.cmd playwright install chromium`)}<h2>2. Run from Test Explorer</h2><p>Open the Testing panel, expand the discovered tests and click the run icon beside a test or suite. Select the Chromium project in the Playwright panel.</p><h2>3. Debug with breakpoints</h2><p>Open a .spec.ts file and click the gutter beside an awaited action to set a breakpoint. Use Debug Test from the Testing panel, inspect variables and step through actions.</p><h2>4. Record and pick locators</h2><p>Use the Playwright panel recording controls to create a test or record at the cursor. Use Pick Locator to inspect an element and prefer accessible roles and labels.</p>${o(`await page.getByRole('button', { name: 'Sign in' }).click();
await expect(page.getByRole('heading', { name: 'Student dashboard' })).toBeVisible();`)}<h2>5. Troubleshooting</h2><p>If tests are missing, confirm the correct workspace folder, installed dependencies and valid configuration. If the browser is missing, run the install command again. If PowerShell blocks npm scripts, use npm.cmd and npx.cmd.</p><h2>Practice assignment</h2><p>Run the generated login test from Test Explorer, debug it with a breakpoint, and inspect the sign-in button using Pick Locator.</p>`},...q(o)};function O(e){const a=e.replace(/^course\/pw\//,""),r=$[a];if(!e.startsWith("course/pw/")||!r)return;const s=Object.keys($),t=s.indexOf(a),n=t?s[t-1]:"generating-tests",i=s[t+1];return`<div class="lesson-layout">${w(a)}<article class="lesson-content"><small>GETTING STARTED · MODULE ${String(t+4).padStart(2,"0")}</small><h1>${r.title}</h1>${r.body}<p>Technical reference: <a href="https://playwright.dev/docs/${r.ref}" target="_blank" rel="noopener noreferrer">Official Playwright guide</a>.</p><a class="button" href="#course/pw/${n}">Previous module</a> <a class="button" href="#course/pw${i?"/"+i:""}">${i?"Next module":"Course overview & quiz"}</a></article></div>`}const h=[{id:"pw",title:"Playwright TypeScript",tag:"TS",description:"Locators, fixtures and browser automation",lesson:"Use getByRole to locate accessible elements."},{id:"sel",title:"Selenium Java",tag:"Java",description:"WebDriver and Page Object Model",lesson:"WebDriver controls a browser."},{id:"api",title:"API Testing",tag:"API",description:"HTTP requests and response validation",lesson:"HTTP 200 indicates a successful request."}],p=e=>`<pre><code>${e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</code></pre>`,M=()=>`<div class="lesson-layout">${w("intro")}<article class="lesson-content"><small>GETTING STARTED · MODULE 01</small><h1>Introduction to Playwright</h1><p>Build confidence in browser automation by writing your first TypeScript test.</p><h2>What is Playwright?</h2><p>Playwright is an open-source browser automation toolkit from Microsoft. Its test runner helps QA engineers check complete user journeys, from signing in to verifying a purchase, without manually repeating every step.</p><h2>Why choose Playwright?</h2><div class="feature-grid"><section><h3>Cross-browser coverage</h3><p>Exercise Chromium, Firefox and WebKit using a shared test suite.</p></section><section><h3>Reliable interactions</h3><p>Actions wait for elements to become actionable; assertions can retry until their conditions are met.</p></section><section><h3>Independent tests</h3><p>Browser contexts separate cookies and session data between tests.</p></section><section><h3>TypeScript support</h3><p>Typed APIs and editor suggestions help catch mistakes during development.</p></section></div><h2>Set up your workspace</h2><p>Install a supported Node.js release (22 LTS or newer supported LTS), VS Code and the Playwright Test extension. Open a terminal in a new practice folder.</p>${p(`node -v
npm.cmd init playwright@latest`)}<p>Choose TypeScript, accept the tests directory, enable GitHub Actions if needed and install the browsers. These commands use Windows PowerShell-compatible executable names.</p><h2>Understand the project files</h2>${p(`my-automation/
  playwright.config.ts
  package.json
  package-lock.json
  tests/
    example.spec.ts`)}<p>The configuration controls browser projects, retries and reporting. Test files contain scenarios and assertions; package files track dependencies.</p><h2>Your first LearnHub test</h2><p>Start LearnHub locally before running this example. Replace the URL with your deployed address when testing online.</p>${p(`import { test, expect } from '@playwright/test';

test('LearnHub home page', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await expect(page.getByRole('heading', {
    name: 'Learn. Practise. Succeed.'
  })).toBeVisible();
});`)}<h2>Execute and debug</h2>${p(`npx.cmd playwright test
npx.cmd playwright test --headed
npx.cmd playwright test --ui
npx.cmd playwright test --debug`)}<p>Use headed mode to observe the browser, UI mode to inspect steps and debug mode to investigate individual actions.</p><h2>Review results</h2>${p("npx.cmd playwright show-report")}<p>The HTML reporter helps investigate test outcomes and available failure attachments. Configure the HTML reporter if your project does not already use it.</p><h2>Keep your tools updated</h2>${p(`npm.cmd install -D @playwright/test@latest
npx.cmd playwright install
npx.cmd playwright --version`)}<p>Check the <a href="https://playwright.dev/docs/intro" target="_blank" rel="noopener noreferrer">official installation guide</a> for supported operating systems and Node.js versions.</p><h2>Practice assignment</h2><p>Write a test that opens the LearnHub course catalogue and checks that the Playwright course is visible.</p><a class="button" href="#course/pw/writing-tests">Next: Writing Tests</a></article></div>`,g=e=>`<pre><code>${e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</code></pre>`,W=()=>`<div class="lesson-layout">${w("generating-tests")}<article class="lesson-content"><small>GETTING STARTED · MODULE 03</small><h1>Generating Tests with Playwright</h1><p>Turn a manual browser journey into a TypeScript automation draft with Codegen.</p><h2>1. What is Codegen?</h2><p>Codegen observes browser interactions and produces automation code. Treat the output as a starting point, not a complete test strategy.</p><h2>2. Launch the recorder in VS Code</h2><p>Start LearnHub in one terminal and open another terminal for the recorder.</p>${g(`npm.cmd run dev
# In a separate terminal:
npx.cmd playwright codegen --target=playwright-test http://localhost:5173/#login`)}<p>A browser and Playwright Inspector open. Perform the login using the demo account, then copy the generated script into a new .spec.ts file.</p><h2>3. Record actions and assertions</h2><p>Click, fill and navigate as a student. Use the Inspector assertion tools to verify visible elements, text or input values. Stop recording before exploring unrelated pages.</p><h2>4. Refine the generated login test</h2>${g(`import { test, expect } from '@playwright/test';

test('recorded student login', async ({ page }) => {
  await page.goto('/#login');
  await page.getByLabel('Email').fill('student@example.com');
  await page.getByLabel('Password').fill('Demo123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', {
    name: 'Student dashboard'
  })).toBeVisible();
});`)}<h2>5. Pick reliable locators</h2><p>Pause recording and use Pick Locator in the Inspector. Select a page element to inspect its suggested locator. Prefer accessible roles, labels and stable test IDs over long CSS chains.</p><h2>6. Record a mobile scenario</h2>${g('npx.cmd playwright codegen --device="iPhone 13" http://localhost:5173/#courses')}<p>Device emulation changes browser characteristics such as viewport and touch support; it does not replace testing on a real phone.</p><h2>7. Save and reuse authentication</h2>${g(`npx.cmd playwright codegen --save-storage=auth.json http://localhost:5173
npx.cmd playwright codegen --load-storage=auth.json http://localhost:5173`)}<p>Storage state can retain cookies and local storage for compatible applications. LearnHub uses sessionStorage for its login, which these options do not preserve. Sign in again for LearnHub. Never commit authentication files or real credentials.</p><h2>8. Run and improve your script</h2>${g(`npx.cmd playwright test tests/generated-login.spec.ts --headed
npx.cmd playwright test tests/generated-login.spec.ts --debug`)}<p>Remove unnecessary actions, add meaningful assertions, extract reusable page methods and avoid fixed waits. Use independent test data.</p><h2>Practice assignment</h2><p>Record a course search for Playwright, assert that the matching course is visible and confirm that an unrelated course is absent. Save the test and execute it twice.</p><p>Technical reference: <a href="https://playwright.dev/docs/codegen" target="_blank" rel="noopener noreferrer">Playwright test generator guide</a>.</p><a class="button" href="#course/pw/writing-tests">Previous: Writing Tests</a> <a class="button" href="#course/pw/running-debugging">Next: Running and Debugging Tests</a></article></div>`,m=e=>`<pre><code>${e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</code></pre>`,U=()=>`<div class="lesson-layout">${w("writing-tests")}<article class="lesson-content"><small>GETTING STARTED · MODULE 02</small><h1>Writing Tests with Playwright</h1><p>Turn a business requirement into an automated check using the LearnHub application.</p><h2>1. Plan your scenario</h2><p>Use Arrange, Act and Assert: establish the starting state, perform a user interaction, then verify the outcome. Each test should have a clear purpose.</p><h2>2. Write your first test</h2><p>Create tests/course-search.spec.ts in VS Code. This example uses the baseURL already configured in LearnHub.</p>${m(`import { test, expect } from '@playwright/test';

test('student can find a Playwright course', async ({ page }) => {
  await page.goto('/#courses');
  await page.getByLabel('Search courses').fill('Playwright');
  await expect(page.getByRole('heading', {
    name: 'Playwright TypeScript'
  })).toBeVisible();
  await expect(page.getByRole('heading', {
    name: 'Selenium Java'
  })).toHaveCount(0);
});`)}<p>The page fixture provides a browser tab. The async function allows browser operations to be awaited in sequence.</p><h2>3. Navigate and interact</h2><p>Prefer accessible names and labels to fragile CSS paths. Playwright checks whether an action can be performed before interacting.</p>${m(`await page.goto('/#login');
await page.getByLabel('Email').fill('student@example.com');
await page.getByLabel('Password').fill('Demo123');
await page.getByRole('button', { name: 'Sign in' }).click();`)}<h3>Common actions</h3><div class="feature-grid"><section><h3>fill / press</h3><p>Enter text or send a keyboard key.</p></section><section><h3>click / hover</h3><p>Activate a control or move the pointer over it.</p></section><section><h3>check / uncheck</h3><p>Change a checkbox selection.</p></section><section><h3>selectOption / setInputFiles</h3><p>Choose a native select option or attach a file.</p></section></div><h2>4. Verify results with assertions</h2>${m(`await expect(page.getByRole('heading', {
  name: 'Student dashboard'
})).toBeVisible();
await expect(page).toHaveURL(/#dashboard$/);`)}<p>Web assertions retry until the expected condition is reached or the timeout expires. Use toHaveText for exact text, toContainText for partial text, toHaveValue for inputs, and toHaveCount for matching elements. Ordinary value comparisons such as expect(2 + 2).toBe(4) are synchronous.</p><h2>5. Keep tests independent</h2><p>Each test normally receives a fresh browser context, so cookies and browser storage from another test do not leak into it. Do not make one test depend on another test's login or enrollment.</p><h2>6. Organize tests with hooks</h2>${m(`import { test, expect } from '@playwright/test';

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
});`)}<p>beforeEach and afterEach surround individual tests. beforeAll and afterAll run for the relevant group in each worker; they may run again if a worker restarts.</p><h2>7. Execute in VS Code</h2>${m(`npx.cmd playwright test tests/course-search.spec.ts --headed
npx.cmd playwright test tests/course-search.spec.ts --debug
npx.cmd playwright show-report`)}<h2>Practice assignment</h2><p>Write a negative login test using an incorrect password. Verify the error message and confirm that the dashboard is not displayed. Avoid fixed sleeps.</p><p>Technical reference: <a href="https://playwright.dev/docs/writing-tests" target="_blank" rel="noopener noreferrer">Official Playwright writing tests guide</a>.</p><a class="button" href="#course/pw/intro">Previous: Introduction</a> <a class="button" href="#course/pw/generating-tests">Next: Generating Tests</a></article></div>`,l=document.querySelector("#app"),k=document.querySelector("#auth"),A=(e,a)=>JSON.parse(localStorage.getItem(e)??JSON.stringify(a)),x=(e,a)=>localStorage.setItem(e,JSON.stringify(a)),d=()=>sessionStorage.getItem("student"),P=()=>`progress:${d()}`,y=()=>A(P(),{}),b=e=>{location.hash=e,v()};function S(e){return`<div class="grid">${e.map(a=>`<article><div class="tag">${a.tag}</div><h2>${a.title}</h2><p>${a.description}</p><a class="button" href="#course/${a.id}">View ${a.title}</a></article>`).join("")}</div>`}function v(){const e=location.hash.slice(1)||"home";if(k.textContent=d()?"Logout":"Login",k.href=d()?"#logout":"#login",e==="video-tutorials"||e==="course/pw/video-tutorials"){l.innerHTML=D();return}if(e==="logout"){sessionStorage.removeItem("student"),b("home");return}if(e==="home"){l.innerHTML=`<section class="hero"><small>BUILD YOUR CAREER</small><h1>Learn. Practise. Succeed.</h1><p>Master modern software testing with practical courses.</p><a class="button" href="#courses">Explore courses</a></section><h2>Popular courses</h2>${S(h)}`;return}if(e==="courses"){l.innerHTML=`<h1>Course catalogue</h1><label for="search">Search courses</label><input id="search" placeholder="Search courses"><div id="results">${S(h)}</div>`,document.querySelector("#search").oninput=t=>{const n=t.target.value.toLowerCase(),i=h.filter(f=>f.title.toLowerCase().includes(n));document.querySelector("#results").innerHTML=i.length?S(i):"<p>No courses found</p>"};return}if(e==="login"||e==="register"){const t=e==="register";l.innerHTML=`<section class="panel"><h1>${t?"Register":"Login"}</h1><form><label for="email">Email</label><input id="email" type="email" required><label for="password">Password</label><input id="password" type="password" minlength="6" required><button>${t?"Create account":"Sign in"}</button><p role="alert"></p></form><a href="#${t?"login":"register"}">${t?"Already registered? Login":"Create an account"}</a></section>`,document.querySelector("form").onsubmit=n=>{n.preventDefault();const i=document.querySelector("#email").value.trim().toLowerCase(),f=document.querySelector("#password").value,u=A("accounts",{"student@example.com":"Demo123"}),C=document.querySelector("[role=alert]");if(t){if(Object.hasOwn(u,i)){C.textContent="Account already exists";return}u[i]=f,x("accounts",u)}else if(!Object.hasOwn(u,i)||u[i]!==f){C.textContent="Invalid email or password";return}sessionStorage.setItem("student",i),b("dashboard")};return}if(e==="dashboard"){if(!d()){b("login");return}const t=y();l.innerHTML=`<h1>Student dashboard</h1><p>My enrolled courses</p>${Object.keys(t).length?h.filter(n=>Object.hasOwn(t,n.id)).map(n=>`<article><h2>${n.title}</h2><progress max="100" value="${t[n.id]}"></progress><p>${t[n.id]}% complete</p><a href="#course/${n.id}">Continue ${n.title}</a></article>`).join(""):"<p>No enrolled courses</p>"}<a href="#courses">Browse courses</a>`;return}const a=B(e);if(a){l.innerHTML=a;return}const r=O(e);if(r){l.innerHTML=r;return}if(e==="course/pw/generating-tests"){l.innerHTML=W();return}if(e==="course/pw/writing-tests"){l.innerHTML=U();return}if(e==="course/pw/intro"){l.innerHTML=M();return}const s=h.find(t=>e===`course/${t.id}`);if(s){const t=!!d()&&Object.hasOwn(y(),s.id);l.innerHTML=`<h1>${s.title}</h1><p>${s.description}</p>${s.id==="pw"?w("",!1):s.id==="sel"?L():""}${t?`<article><h2>Lesson 1</h2><p>${s.lesson}</p><h2>Quiz</h2><form><fieldset><legend>Is automated testing useful for regression?</legend><label><input type="radio" name="answer" value="yes" required> Yes</label><label><input type="radio" name="answer" value="no"> No</label></fieldset><button>Submit quiz</button><p role="status"></p></form></article>`:'<button id="enroll">Enroll now</button>'}`,t?document.querySelector("form").onsubmit=n=>{n.preventDefault(),new FormData(n.target).get("answer")==="yes"?(x(P(),{...y(),[s.id]:100}),document.querySelector("[role=status]").textContent="Quiz passed! Course completed."):document.querySelector("[role=status]").textContent="Try again"}:document.querySelector("#enroll").onclick=()=>{if(!d()){b("login");return}x(P(),{...y(),[s.id]:0}),v()};return}l.textContent="Page not found"}document.querySelector("#footer-social").innerHTML=I();window.addEventListener("hashchange",v);v();H();
