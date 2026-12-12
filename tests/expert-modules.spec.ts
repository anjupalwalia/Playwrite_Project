import {test,expect} from '@playwright/test';
for (const [slug,title] of [['locators','Locators'],['assertions','Assertions'],['fixtures','Fixtures'],['page-object-model','Page Object Model'],['api-automation','API Automation'],['mcp-genai','Playwright MCP and GenAI']]) {
 test(`open ${title}`,async({page})=>{
  await page.goto('/#course/pw');
  await page.getByRole('link',{name:title,exact:true}).click();
  await expect(page.getByRole('heading',{name:title,exact:true})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Practice assignment'})).toBeVisible();
  await expect(page).toHaveURL(new RegExp(slug+'$'));
 });
}
