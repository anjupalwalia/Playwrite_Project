import {test,expect} from '@playwright/test';
test('Social links and video tutorials',async ({page})=>{
 await page.goto('/');
 for(const area of ['footer']){
  await expect(page.locator(area).getByRole('link',{name:'Subscribe on YouTube'})).toHaveAttribute('href','https://www.youtube.com/@anjuautomationlab?sub_confirmation=1');
  await expect(page.locator(area).getByRole('link',{name:'Follow on Facebook'})).toHaveAttribute('href','https://www.facebook.com/profile.php?id=61588820474789');
 }
 await page.goto('/#course/pw/intro');
 await page.getByRole('link',{name:'Video Tutorials',exact:true}).last().click();
 await expect(page.getByRole('heading',{name:'Duniya Anju Ki'})).toBeVisible();
 await expect(page.getByRole('link',{name:'Visit YouTube'})).toHaveAttribute('target','_blank');
});

test('Social follow buttons appear in footer and not header', async ({page})=>{
 for(const route of ['/#home','/#courses','/#course/pw/intro','/#login','/#video-tutorials']){
  await page.goto(route);
  for(const name of ['YouTube','Facebook','Instagram']){
   await expect(page.locator('header').getByRole('link',{name:`${name==='YouTube'?'Subscribe on':'Follow on'} ${name}`})).toHaveCount(0);
   const link=page.locator('footer').getByRole('link',{name:`${name==='YouTube'?'Subscribe on':'Follow on'} ${name}`});
   await expect(link).toBeVisible();
   await expect(link).toHaveAttribute('target','_blank');
   await expect(link.locator('svg')).toBeVisible();
  }
 }
});

test('Instagram follow link is available in footer and Messenger', async ({page})=>{
 for(const route of ['/#home','/#courses','/#course/pw/intro','/#login','/#video-tutorials']){
  await page.goto(route);
  const link=page.locator('footer').getByRole('link',{name:'Follow on Instagram'});
  await expect(link).toHaveAttribute('href','https://www.instagram.com/anjukiduniya2026/');
  await expect(page.locator('a[href*="instagram.com"]')).toHaveCount(2);
 }
});
