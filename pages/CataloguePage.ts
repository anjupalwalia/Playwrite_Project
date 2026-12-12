import type {Page} from '@playwright/test';
export class CataloguePage {
 constructor(private readonly page:Page){}
 async open(){await this.page.goto('/#courses');}
 async search(query:string){await this.page.getByLabel('Search courses').fill(query);}
 course(title:string){return this.page.getByRole('heading',{name:title,exact:true});}
}
