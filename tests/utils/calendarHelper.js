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
    const monthHeader = scope.locator('.DayPicker-Caption').first();
    const prevButton  = scope.locator('.DayPicker-NavButton--prev').first();
    const nextButton  = scope.locator('.DayPicker-NavButton--next').last();

    // DayPicker nav buttons use hover-based CSS visibility. Move the mouse over the
    // calendar body so the buttons remain visible throughout navigation.
    await scope.hover({ force: true });

    let safetyNet = 0;

    while (safetyNet < 48) {
        const headerText = await monthHeader.innerText();
        const yearMatch  = headerText.match(/\d{4}/);
        if (!yearMatch) throw new Error(`Could not find year in calendar header: "${headerText}"`);

        const currentYear    = parseInt(yearMatch[0]);
        const allWeekTexts   = await scope.locator('.DayPicker-WeekNumber').allInnerTexts();
        const validWeeks     = allWeekTexts.filter(w => /^W\d+$/.test(w));

        // console.log(`  [${safetyNet}] Header: "${headerText}" | Weeks: ${validWeeks.join(', ')} | Target: ${targetWeek}`);

        // Check if target week is visible in any pane
        const weekLocator = scope.locator('.DayPicker-WeekNumber', { hasText: targetWeek });
        if (await weekLocator.first().isVisible()) {
            if (currentYear === targetYearInt) {
                await weekLocator.first()
                    .locator('xpath=..')
                    .locator('.DayPicker-Day:not(.DayPicker-Day--outside)')
                    .first()
                    .click();
                console.log(`✅ Selected ${targetWeek} in "${headerText}"`);
                return;
            }
        }

        // Navigate in the right direction.
        // dispatchEvent bypasses all Playwright actionability checks (including hover-gated
        // visibility on the DayPicker nav buttons) and fires a native browser click.
        if (currentYear > targetYearInt) {
            // console.log(`  → year ${currentYear} > ${targetYearInt}, clicking PREV`);
            await prevButton.dispatchEvent('click');
        } else if (currentYear < targetYearInt) {
            console.log(`  → year ${currentYear} < ${targetYearInt}, clicking NEXT`);
            await nextButton.dispatchEvent('click');
        } else if (validWeeks.length > 0) {
            // Same year — determine direction from visible week range
            const firstNum = parseInt(validWeeks[0].replace('W', ''));
            const lastNum  = parseInt(validWeeks[validWeeks.length - 1].replace('W', ''));

            // Year-boundary wrap: calendar shows high weeks (e.g. W48-W52) AND low weeks (e.g. W01-W04)
            // In this case, low-numbered targets are AHEAD in time (go NEXT),
            // high-numbered targets are BEHIND in time (go PREV).
            const isWrapping = lastNum < firstNum;
            const goNext = isWrapping
                ? targetWeekNum <= 26                // low weeks are ahead of the year boundary
                : targetWeekNum > lastNum;           // target is beyond what's currently shown

            console.log(`  → weeks ${validWeeks[0]}..${validWeeks[validWeeks.length - 1]}, wrap=${isWrapping}, target W${targetWeekNum}, clicking ${goNext ? 'NEXT' : 'PREV'}`);
            if (goNext) {
                await nextButton.dispatchEvent('click');
            } else {
                await prevButton.dispatchEvent('click');
            }
        } else {
            console.log(`  → no valid weeks found, clicking NEXT (fallback)`);
            await nextButton.dispatchEvent('click');
        }

        await page.waitForTimeout(600);
        safetyNet++;
    }

    throw new Error(`Failed to find fiscal week "${fiscalString}" after searching ${safetyNet} months.`);
}

module.exports = { selectFiscalWeek };
