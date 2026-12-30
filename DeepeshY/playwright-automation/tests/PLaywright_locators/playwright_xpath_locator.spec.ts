import {test} from '@playwright/test'

test("Xpath example :", async({page})=> {
    await page.goto("https://sqatools.in/automation-practice-page/")
    await page.locator("//input[@placeholder='Enter username']").fill("Rahul")
    await page.locator("//input[@id='password']").fill("user@12345")
    await page.locator("//input[@id='password']").fill("user@12345")
    const TextArea = page.locator("//textarea[@aria-label='Address']")
    await TextArea.clear()
    await TextArea.fill("Mumbai, BKC")

    await page.locator("//label[text()='Male']").check()
    await page.locator("//label[text()='Selenium']").check()

    await page.locator("//ul[@class='wp-block-list']//a[contains(text(), 'Insurance Website')]").click()

})