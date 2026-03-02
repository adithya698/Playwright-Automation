import{test, expect} from '@playwright/test'

test('verify page url', async({page})=>{
    await page.goto("https://www.google.com/")

    let url:string=await page.url();
    console.log(url)
    await expect(page).toHaveURL('https://www.google.com/')

})

test('verify page title', async({page})=>{
    await page.goto("https://www.facebook.com/")
    let title:string = await page.title()
    console.log("Title", title)
    await expect(page).toHaveTitle("Facebook")
    
 
})




