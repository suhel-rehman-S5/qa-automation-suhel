/**
 * Navigates a fiscal calendar and selects a week row based on a string like "2025_W01".
 * Built specifically for the Torrid fiscal calendar (Feb = W01).
 */
async function selectFiscalWeek(scope, fiscalString) {
    // 1. Break down the input string into Year and Week components
    const [targetYear, targetWeek] = fiscalString.split('-');
    const targetWeekNum = parseInt(targetWeek.replace('W', ''));

    // We use scope.locator to only look inside the opened picker box
    // Added .first() to monthHeader because the UI shows two months at once
    // 2. Define locators based on the DayPicker HTML structure
    const monthHeader = scope.locator('.DayPicker-Caption').first();
    const prevButton = scope.locator('.DayPicker-NavButton--prev');
    const nextButton = scope.locator('.DayPicker-NavButton--next');

    let safetyNet = 0;

    // 3. Start a loop that acts like a "Search Engine" for the correct month
    while (safetyNet < 48) {
        // Read the current month/year displayed at the top of the calendar
        const headerText = await monthHeader.innerText();
        const yearMatch = headerText.match(/\d{4}/);

        if (!yearMatch) throw new Error(`Could not find year in header: ${headerText}`);
        const currentYear = parseInt(yearMatch[0]);

        // Look for the specific Week Number cell (e.g., "W01") in the current view
        const weekLocator = scope.locator('.DayPicker-Month').first().locator('.DayPicker-WeekNumber', { hasText: targetWeek });
        const weekIsPresent = await weekLocator.isVisible();

        /**
         * 4. SUCCESS CONDITION CHECK
         * We verify if the week on screen belongs to the correct Fiscal Year.
         * Logic: It's a match if the year matches OR if it's W52/53 appearing in Jan of the next year.
         */
        if (weekIsPresent) {
            const isCorrectFiscalYear = (currentYear === parseInt(targetYear)) || (currentYear === parseInt(targetYear) + 1 && targetWeekNum > 50);

            if (isCorrectFiscalYear) {
                // We've found the target! 
                // We move from the 'Week Label' to its parent row (xpath=..)
                // Then click the first valid day button that is NOT an 'outside' day (greyed out)
                await weekLocator.locator('xpath=..').locator('.DayPicker-Day:not(.DayPicker-Day--outside)').first().click();

                console.log(`Success: Selected ${targetWeek} in ${headerText}`);
                return; // Exit the function successfully
            }
        }

        /**
         * 5. NAVIGATION DIRECTION LOGIC
         * We prioritize the Year first. We only 'hunt' by week if we are in the target year.
         */
        const targetYearInt = parseInt(targetYear);

        if (currentYear > targetYearInt) {
            await prevButton.click();
        }
        else if (currentYear < targetYearInt) {
            await nextButton.click();
        }
        else {
            /** * INTELLIGENT HUNT: 
             * We are in the target year. We find the first valid week number on screen 
             * (e.g., "W05") and compare it to our target (e.g., "W30").
             */
            const weekNumbers = await scope.locator('.DayPicker-Month').first().locator('.DayPicker-WeekNumber').allInnerTexts();
            const firstValidWeek = weekNumbers.find(w => /^W\d+$/.test(w));

            if (firstValidWeek) {
                const currentVisibleWeekNum = parseInt(firstValidWeek.replace('W', ''));

                if (currentVisibleWeekNum > targetWeekNum) {
                    await prevButton.click();
                } else {
                    await nextButton.click();
                }
            } else {
                // Fallback: If no week numbers are found (e.g., "---"), move forward
                await nextButton.click();
            }
        }

        // 6. Wait for the UI animation to finish before the next loop starts
        await scope.page().waitForTimeout(300);
        safetyNet++;
    }

    // 7. If the loop finishes without returning, the date was not found
    throw new Error(`Failed to find fiscal week ${fiscalString} after 4 years of searching.`);
}
exports.selectFiscalWeek = selectFiscalWeek;