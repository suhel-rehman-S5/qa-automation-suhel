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
    console.log(`--- Selecting Start Week: ${startFiscal} ---`);
    await navigateAndClick(scope, page, startFiscal);

    if (endFiscal) {
        console.log(`--- Selecting End Week: ${endFiscal} ---`);
        await navigateAndClick(scope, page, endFiscal);
    }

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
    if (!fiscalString) {
        throw new Error(`navigateAndClick received an invalid fiscalString: "${fiscalString}".`);
    }

    // Parse "2024-W26" or "2024_W26"
    const separator = fiscalString.includes('-') ? '-' : '_';
    const [targetYear, targetWeek] = fiscalString.split(separator);
    const targetWeekNum = parseInt(targetWeek.replace('W', ''));
    const targetYearInt = parseInt(targetYear);

    if (!targetYear || !targetWeek || isNaN(targetWeekNum) || isNaN(targetYearInt)) {
        throw new Error(`Could not parse fiscalString: "${fiscalString}". Expected format: "2024-W26".`);
    }

    // Two-pane DayPicker: one prev button (far left), one next button (far right)
    const prevButton = scope.locator('.DayPicker-NavButton--prev').first();
    const nextButton = scope.locator('.DayPicker-NavButton--next').last();

    let safetyNet = 0;

    while (safetyNet < 48) {
        const headerText = await scope.locator('.DayPicker-Caption').first().innerText();
        const yearMatch  = headerText.match(/\d{4}/);
        if (!yearMatch) throw new Error(`Could not find year in calendar header: "${headerText}"`);
        const currentYear = parseInt(yearMatch[0]);

        const allWeekTexts = await scope.locator('.DayPicker-WeekNumber').allInnerTexts();
        const validWeeks   = allWeekTexts.filter(w => /^W\d+$/.test(w));

        const firstNum   = validWeeks.length > 0 ? parseInt(validWeeks[0].replace('W', '')) : 0;
        const lastNum    = validWeeks.length > 0 ? parseInt(validWeeks[validWeeks.length - 1].replace('W', '')) : 0;
        const isWrapping = validWeeks.length > 0 && lastNum < firstNum;

        // A fiscal year occasionally has 53 weeks. When the display wraps AND firstNum > 52,
        // the high-numbered week (W53) is the overflow tail of the PREVIOUS fiscal year shown
        // in the new year's calendar page — so the visible low weeks (W01..lastNum) belong to
        // currentYear (the left-pane caption year).
        // When firstNum <= 52, it is a normal year-end boundary: high weeks belong to
        // currentYear, low weeks belong to currentYear+1.
        const isOverflowWeek = isWrapping && firstNum > 52;

        // Check if target week is visible in any pane.
        const weekLocator = scope.locator('.DayPicker-WeekNumber', { hasText: targetWeek });
        if (await weekLocator.first().isVisible()) {
            const effectiveYear = (isWrapping && targetWeekNum <= lastNum)
                ? (isOverflowWeek ? currentYear : currentYear + 1)
                : currentYear;

            if (effectiveYear === targetYearInt) {
                await weekLocator.first()
                    .locator('xpath=..')
                    .locator('.DayPicker-Day:not(.DayPicker-Day--outside)')
                    .first()
                    .click();
                console.log(`✅ Selected ${targetWeek} in "${headerText}" (effectiveYear=${effectiveYear})`);
                return;
            }
        }

        // Navigate in the right direction
        if (currentYear > targetYearInt) {
            await prevButton.click();
        } else if (currentYear < targetYearInt) {
            console.log(`  → year ${currentYear} < ${targetYearInt}, clicking NEXT`);
            await nextButton.click();
        } else if (validWeeks.length > 0) {
            // Same year. When wrapping with an overflow W53, low weeks (W01+) belong to
            // currentYear - target beyond lastNum means go NEXT. For a normal year-end
            // boundary (firstNum <= 52) the low weeks belong to currentYear+1, so any
            // target that is currentYear must lie earlier in the year → always go PREV.
            const goNext = isWrapping
                ? (isOverflowWeek && targetWeekNum > lastNum)
                : targetWeekNum > lastNum;

            console.log(`  → weeks ${validWeeks[0]}..${validWeeks[validWeeks.length - 1]}, wrap=${isWrapping}, target W${targetWeekNum}, clicking ${goNext ? 'NEXT' : 'PREV'}`);
            if (goNext) {
                await nextButton.click();
            } else {
                await prevButton.click();
            }
        } else {
            console.log(`  → no valid weeks found, clicking NEXT (fallback)`);
            await nextButton.click();
        }

        await page.waitForTimeout(300);
        safetyNet++;
    }

    throw new Error(`Failed to find fiscal week "${fiscalString}" after searching ${safetyNet} months.`);
}

module.exports = { selectFiscalWeek };
