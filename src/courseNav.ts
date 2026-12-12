export const modules = [["intro", "Introduction"], ["writing-tests", "Writing Tests"], ["generating-tests", "Generating Tests"], ["running-debugging", "Running and Debugging Tests"], ["trace-viewer", "Trace Viewer"], ["ci-cd", "Setting up CI/CD"], ["vscode-integration", "VS Code Integration"], ["locators", "Locators"], ["assertions", "Assertions"], ["fixtures", "Fixtures"], ["page-object-model", "Page Object Model"], ["api-automation", "API Automation"], ["mcp-genai", "Playwright MCP and GenAI"], ["video-tutorials", "Video Tutorials"], ["", "Course overview & quiz"]];
export function courseNav(active: string, sidebar = true) {
 const links = modules.map(([slug,title]) => `<a href="#course/pw${slug ? '/'+slug : ''}"${slug===active?' class="active" aria-current="page"':''}>${title}</a>`).join('');
 return sidebar ? `<aside class="lesson-nav"><strong>PLAYWRIGHT WITH TYPESCRIPT</strong>${links}</aside>` : `<nav class="course-tabs" aria-label="Course sections">${links}</nav>`;
}
