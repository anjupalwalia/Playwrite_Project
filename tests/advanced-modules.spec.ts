import {test,expect} from '@playwright/test';
for(const [slug,title] of [['running-debugging','Running and Debugging Tests'],['trace-viewer','Trace Viewer'],['ci-cd','Setting up CI/CD'],['vscode-integration','VS Code Integration']]) {
 test(`open ${title}`,async({page})=>{
  await page.goto('/#course/pw');
  await page.getByRole('link',{name:title,exact:true}).click();
  await expect(page.getByRole('heading',{name:title,exact:true})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Practice assignment'})).toBeVisible();
  await expect(page).toHaveURL(new RegExp(slug+'$'));
 });
}
