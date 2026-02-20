/**
 * Navigates a fiscal calendar and selects a week row based on a string like "2025_W01".
 * Built specifically for the Torrid fiscal calendar (Feb = W01).
 */
export async function selectFiscalWeek(scope, fiscalString) {
    // 1. Break down the input string into Year and Week components
    const [targetYear, targetWeek] = fiscalString.split('_');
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
        const weekLocator = scope.locator('.DayPicker-WeekNumber', { hasText: targetWeek });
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
         * If we haven't found the week yet, the script decides which way to click.
         */
        if (currentYear > parseInt(targetYear) + 1) {
            // If the header year is much higher than target, click Previous
            await prevButton.click();
        } 
        else if (currentYear < parseInt(targetYear)) {
            // If the header year is lower than target, click Next
            await nextButton.click();
        } 
        else {
            /**
             * If we are in the correct Year neighborhood, we "hunt" for the month.
             * Low week numbers (W01-W19) are early in the year (around Feb).
             * High week numbers (W20-W52) are later in the year.
             */
            if (targetWeekNum < 20) {
                await prevButton.click(); // Hunt towards the start of the fiscal year
            } else {
                await nextButton.click(); // Hunt towards the end of the fiscal year
            }
        }

        // 6. Wait for the UI animation to finish before the next loop starts
        await scope.page().waitForTimeout(300);
        safetyNet++;
    }

    // 7. If the loop finishes without returning, the date was not found
    throw new Error(`Failed to find fiscal week ${fiscalString} after 4 years of searching.`);
}