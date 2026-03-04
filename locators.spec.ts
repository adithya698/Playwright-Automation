import{test, expect, Locator} from "@playwright/test"

test('Verify the logo', async({page})=>{
    await page.goto("https://automationexercise.com/");
   const logo:Locator = page.getByAltText("Website for automation practice");
   await expect(logo).toBeVisible();
})


// accept substring also & Regular exp & full string, its case sensitive

test("verify the text", async({page})=>{
    await page.goto("https://automationexercise.com/");
    await expect(page.getByText("Subscription")).toBeVisible() 
    //await expect(page.getByText("/Website\s+for\s+automation\s+practice/i"))toBeVisible(); i ingnorecase
})