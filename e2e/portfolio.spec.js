const {test,expect}=require('@playwright/test');
test('home and navigation work',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:'Ting-Yang Chou'})).toBeVisible();
 await page.getByRole('link',{name:'View My Projects'}).click();
 await expect(page).toHaveURL(/\/projects/);
});
