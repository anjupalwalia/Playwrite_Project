import {test,expect} from '../fixtures/student';
import {CataloguePage} from '../pages/CataloguePage';
test('fixture login',async({loginPage,page})=>{await loginPage.login('student@example.com','Demo123');await expect(page.getByRole('heading',{name:'Student dashboard'})).toBeVisible();});
test('API and UI catalogue',async({request,page})=>{const response=await request.get('/api/courses');await expect(response).toBeOK();const courses=await response.json();expect(courses).toEqual(expect.arrayContaining([expect.objectContaining({id:'pw',title:'Playwright TypeScript'})]));const catalogue=new CataloguePage(page);await catalogue.open();await catalogue.search('Playwright');await expect(catalogue.course('Playwright TypeScript')).toBeVisible();});
