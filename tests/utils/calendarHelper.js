/**
 * calendarHelper.js
 * Selects a fiscal week range (start + optional end) in the DayPicker calendar.
 *
 * @param {import('playwright').Locator} scope  - The datepicker container locator
 * @param {import('playwright').Page}    page   - The Playwright page (needed for waitForTimeout)
 * @param {string} startFiscal                  - e.g. "2024-W26" or "2024_W26"
 * @param {string} [endFiscal]                  - e.g. "2024-W30" (optional — omit for single week)
 */
async function selectFiscalWeek(scope, page, startFiscal, endFiscal) {
    // 1. Select the Start Week
    console.log(`--- Selecting Start Week: ${startFiscal} ---`);
    await navigateAndClick(scope, page, startFiscal);

    // 2. Select the End Week (only if provided)
    if (endFiscal) {
        console.log(`--- Selecting End Week: ${endFiscal} ---`);
        await navigateAndClick(scope, page, endFiscal);
    }

    // 3. Click the confirm checkmark button if visible
    const confirmBtn = scope.locator('.fa-check, .DayPicker-Confirm').first();
    if (await confirmBtn.isVisible()) {
        await confirmBtn.click();
        console.log('Range confirmed with checkmark.');
    }
}

/**
 * Internal: Navigates the fiscal calendar and clicks the target week row.
 *
 * @param {import('playwright').Locator} scope
 * @param {import('playwright').Page}    page
 * @param {string} fiscalString  - e.g. "2024-W26"
 */
async function navigateAndClick(scope, page, fiscalString) {
    // Guard: catch undefined/null early with a clear message
    if (!fiscalString) {
        throw new Error(`navigateAndClick received an invalid fiscalString: "${fiscalString}". Check that both start and end weeks are passed correctly.`);
    }

    // 1. Parse input — supports both "2024-W26" and "2024_W26"
    const separator = fiscalString.includes('-') ? '-' : '_';
    const [targetYear, targetWeek] = fiscalString.split(separator);
    const targetWeekNum = parseInt(targetWeek.replace('W', ''));
    const targetYearInt = parseInt(targetYear);

    if (!targetYear || !targetWeek || isNaN(targetWeekNum) || isNaN(targetYearInt)) {
        throw new Error(`Could not parse fiscalString: "${fiscalString}". Expected format: "2024-W26" or "2024_W26".`);
    }

    // 2. Locators inside the picker
    const monthHeader = scope.locator('.DayPicker-Caption').first();
    const prevButton  = scope.locator('.DayPicker-NavButton--prev');
    const nextButton  = scope.locator('.DayPicker-NavButton--next');

    let safetyNet = 0;

    while (safetyNet < 48) {
        const headerText = await monthHeader.innerText();
        const yearMatch  = headerText.match(/\d{4}/);
        if (!yearMatch) throw new Error(`Could not find year in calendar header: "${headerText}"`);

        const currentYear = parseInt(yearMatch[0]);

        // 3. SUCCESS: Is the target week visible in the first month pane?
        const weekLocator = scope.locator('.DayPicker-Month').first()
                                 .locator('.DayPicker-WeekNumber', { hasText: targetWeek });

        if (await weekLocator.isVisible()) {
            if (currentYear === targetYearInt) {
                await weekLocator
                    .locator('xpath=..')
                    .locator('.DayPicker-Day:not(.DayPicker-Day--outside)')
                    .first()
                    .click();
                console.log(`✅ Selected ${targetWeek} in "${headerText}"`);
                return;
            }
        }

        // 4. NAVIGATION: Move calendar in the right direction
        if (currentYear > targetYearInt) {
            await prevButton.click();
        } else if (currentYear < targetYearInt) {
            await nextButton.click();
        } else {
            // Same year — use visible week numbers to decide direction
            const weekNumbers    = await scope.locator('.DayPicker-Month').first()
                                              .locator('.DayPicker-WeekNumber').allInnerTexts();
            const firstValidWeek = weekNumbers.find(w => /^W\d+$/.test(w));

            if (firstValidWeek) {
                const currentVisibleWeekNum = parseInt(firstValidWeek.replace('W', ''));
                if (currentVisibleWeekNum > targetWeekNum) {
                    await prevButton.click();
                } else {
                    await nextButton.click();
                }
            } else {
                await nextButton.click(); // Fallback
            }
        }

        // 5. Wait for calendar animation before next loop iteration
        await page.waitForTimeout(300);
        safetyNet++;
    }

    throw new Error(`Failed to find fiscal week "${fiscalString}" after searching ${safetyNet} months.`);
}

module.exports = { selectFiscalWeek };