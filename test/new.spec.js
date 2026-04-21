import {test,expect} from '@playwright/test';

test('new',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com');  

    await page.waitForTimeout(5000);

    await page.locator('#name').fill('Debashree');
    await page.locator('#email').fill('Debashreemishra@yahoo.com');
    await page.locator('#phone').fill('4763565643');
    await page.locator('#textarea').fill('Myhome');
    await page.locator('#female').check();
    await page.locator('//label[normalize-space()="Sunday"]').check();
    await page.locator('//label[normalize-space()="Monday"]').check();
    await page.locator('#country').selectOption('India');
    await page.locator('#colors').selectOption('Red');
    await page.locator('#colors').selectOption(['Yellow','Blue']);
    await expect(page.locator('#animals option')).toHaveCount(10);
    await page.locator('#datepicker').click();
    await page.locator("a[title='Next']").click();
    await page.locator("//a[normalize-space()='23']").click();
    await page.locator('#alertBtn').click();
    await page.waitForTimeout(7000);

    page.on('alert' ,async dialog=>{
        await expect(alert.type()).toContain('alert');
        await alert.accept();
    })


await page.waitForTimeout(7000);


});