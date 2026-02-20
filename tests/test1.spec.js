import {test, expect} from '@playwright/test';
import { selectFiscalWeek } from './utils/calendarHelper';

test.only('first test', async ({page})=> {
    await page.goto("https://qa.torrid.oci.s5stratos.com/");

    var text = await page.locator("a[data-id='bottom-up'] label").textContent();
    console.log(text);

    await page.locator("a[data-id='bottom-up'] label").click();
    //048. Wovens Torrid

    await page.pause();
    await page.locator('.s5-MuiFormControl-root', { hasText: 'Product' }).locator('input').fill('048. Wovens');
    await page.getByRole('option', { name: '048. Wovens' }).click();
    await page.locator('.s5-MuiFormControl-root', { hasText: 'Location' }).locator('input').fill('Torrid');
    await page.getByRole('option', { name: 'Torrid' }).click();
    
    // 1. Target the specific Hindsighting container
    const hindsightingPicker = page.locator('[data-qa="datepicker-hindsightingperiod"]');
    
    // 2. Click to open the calendar (This makes it :visible)
    await hindsightingPicker.locator('[data-qa="DatePickerInput"]').click();

    // 3. Pass the SCOPED locator to the helper instead of the whole page
    await selectFiscalWeek(hindsightingPicker, '2025_W01');
})
