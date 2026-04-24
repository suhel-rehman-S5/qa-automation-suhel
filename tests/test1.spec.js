import {test, expect} from '@playwright/test';
import { selectFiscalWeek } from './utils/calendarHelper';
import { performAuthentication } from './utils/authHelper';

test.describe("Hindsighting Access Test", () => {
    // This hook runs once before all tests in this file, but is NOT counted as a TC
    test.beforeAll(async ({ browser }) => {
        const context = await browser.newContext({ storageState: undefined });
        const page = await context.newPage();
        await performAuthentication(page);
        await page.close();
    });

test('first test', async ({page})=> {
    await page.goto("https://qa.torrid.oci.s5stratos.com/");

    var text = await page.locator("a[data-id='bottom-up'] label").textContent();
    console.log(text);

    await page.locator("a[data-id='bottom-up'] label").click();

    await page.locator('.s5-MuiFormControl-root', { hasText: 'Product' }).locator('input').fill('048. Wovens');
    await page.getByRole('option', { name: '048. Wovens' }).click();
    await page.locator('.s5-MuiFormControl-root', { hasText: 'Location' }).locator('input').fill('Torrid');
    await page.getByRole('option', { name: 'Torrid' }).click();
    
    // 1. Target the specific Hindsighting container
    const hindsightingPicker = page.locator('[data-qa="datepicker-hindsightingperiod"]');
    
    // 2. Click to open the calendar (This makes it :visible)
    await hindsightingPicker.locator('[data-qa="DatePickerInput"]').click();

    // await page.pause();
    // 3. Pass the SCOPED locator to the helper instead of the whole page
    await selectFiscalWeek(hindsightingPicker, '2024-W26');
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByRole('button').nth(4).click();
    await page.locator('span.fas.fa-check').first().waitFor();
    var scopeText = await page.locator('span.nav.navbar-nav.navbar-left').textContent();
    console.log("Scope Text "+scopeText);

})
})

