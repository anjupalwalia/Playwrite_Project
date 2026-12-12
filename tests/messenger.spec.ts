import {test,expect} from '@playwright/test';
test('Messenger support is available across pages',async({page})=>{
 for(const route of ['/#home','/#courses','/#course/pw/intro','/#login']){
  await page.goto(route);
  const toggle=page.getByRole('button',{name:'Chat with Anju on Messenger'});
  await expect(toggle).toBeVisible();
  await toggle.click();
  const link=page.getByRole('link',{name:'Open Messenger'});
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href','https://m.me/61588820474789');
  await expect(link).toHaveAttribute('target','_blank');
  for(const name of ['Subscribe on YouTube','Follow on Facebook','Follow on Instagram']){
   await expect(page.locator('#messenger-panel').getByRole('link',{name})).toBeVisible();
  }
  await toggle.click();
  await expect(link).toBeHidden();
 }
});
