import {test,expect} from '@playwright/test';
test('Selenium lessons are accessible',async ({page})=>{
 await page.goto('/#course/sel');
 await page.getByRole('link',{name:'Introduction to Selenium',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Introduction to Selenium',exact:true})).toBeVisible();
 await page.getByRole('link',{name:'Next: Java and Maven Setup'}).click();
 await expect(page.getByRole('heading',{name:'Java and Maven Setup'})).toBeVisible();
 await page.getByRole('link',{name:'Page Object Model',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Page Object Model',exact:true})).toBeVisible();
});
