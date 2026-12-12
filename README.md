# LearnHub
Local educational demo. Install Node.js 22 and VS Code. Open this folder in VS Code. In Windows PowerShell use `npm.cmd install`, `npx.cmd playwright install chromium`, then `npm.cmd run dev`. Open http://localhost:5173. Demo login: student@example.com / Demo123. Run `npm.cmd test` in a second terminal, `npm.cmd run test:ui` for interactive testing, `npm.cmd run report` for reports. Tests start the dev server automatically if needed. Mock API: GET /api/courses (development server only). Accounts and progress use browser localStorage, session uses sessionStorage. Passwords are stored in plaintext for this local demo only: never use real credentials or deploy as production authentication. Courses and quizzes are sample content. No real payments or external database. Dependencies must be downloaded locally. 

## Writing Tests module
Open /#course/pw/writing-tests. Run the practice tests with `npx.cmd playwright test tests/course-search.spec.ts --headed`.

Module 03: Generating Tests — http://localhost:5173/#course/pw/generating-tests

Modules 04–07: Running and Debugging Tests, Trace Viewer, Setting up CI/CD, VS Code Integration. Open them from the course sidebar.

## Advanced modules
Locators, Assertions, Fixtures, Page Object Model, API Automation and Playwright MCP and GenAI are available from the Playwright course sidebar. Run `npx playwright test tests/expert-modules.spec.ts tests/expert-practice.spec.ts` for the new examples. CRUD examples require a separate sandbox API; MCP requires a compatible AI client and manual setup.

## Social channels
The footer and Messenger welcome panel contain voluntary YouTube Subscribe, Facebook Follow and Instagram Follow links. The header has no social links. Video Tutorials retains YouTube and Facebook channel links. No featured Reel promotion or automatic follows are included.

## Messenger support
The floating support button opens a local greeting panel and links to https://m.me/61588820474789. Confirm this destination accepts messages from another Facebook account. No automated replies or embedded Messenger chat are implemented.

## Selenium with Java
The Selenium Java course now includes 14 introductory lessons, examples and exercises. Java snippets are educational and require a separate Java/Maven project; they do not execute in the browser. Reference: https://www.tutorialspoint.com/selenium/selenium_with_java_tutorial.htm
