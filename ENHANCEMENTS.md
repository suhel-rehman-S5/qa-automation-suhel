# Future Enhancements

A running list of improvements identified during framework review. Pick these up when the time is right.

---

## Code Quality

- **ESLint + Prettier setup** — Enforce consistent code style across the project (quotes, var vs const, spacing). Add `lint` and `format` scripts to `package.json`. Prevents style inconsistencies as the team grows.

---

## CI/CD

- **GitHub Secrets for credentials** — In `.github/workflows/playwright-cucumber-ci.yml`, replace `${{ env.EMAIL }}` and `${{ env.PASSWORD }}` with `${{ secrets.EMAIL }}` and `${{ secrets.PASSWORD }}`. Requires adding `EMAIL` and `PASSWORD` under repo Settings → Secrets and variables → Actions.

- **Auto-trigger on push/PR** — Uncomment the `push` trigger in the CI workflow so tests run automatically on every commit to `main`, not just manual dispatch.

---

## Reporting

- **Email reporting** — Send test results via email after each CI run. Planned in `playwright_CI_Email_Integration.md`. Use GitHub Action `dawidd6/action-send-mail` to send the HTML report as an attachment on completion.

- **Report cleanup** — Uncomment the cleanup block in `generate-cucumber-report.js` to keep only the 3 most recent HTML reports and prevent disk bloat.

---

## Test Coverage

- **Multi-browser testing** — Enable Firefox and WebKit projects in `playwright.config.js` (currently commented out) to catch cross-browser issues.

- **Visual regression testing** — Add screenshot comparison tests to catch unintended UI changes.

- **Negative & edge case scenarios** — Add scenarios for network failures, empty datasets, invalid inputs, and boundary values.

- **Test tags strategy** — Introduce `@regression`, `@critical`, `@slow` tags so subsets of tests can be run selectively (e.g. smoke only on PRs, full regression nightly).

---

## High Priority (Deferred)

- **Fragile selectors** — Replace `.nth(4)` in `HindsightingPage.js:30` with a named selector. Replace exact text matches in `StyleReviewPage.js` with regex. Use `data-testid` or `data-qa` attributes wherever possible.

- **`waitForTimeout` removal** — Replace `page.waitForTimeout(300)` in `calendarHelper.js:106` with element-based waits (`locator.waitFor()`).

- **Auth failure detection** — Add error detection in `authHelper.js` for wrong password, MFA prompts, and unexpected login flows.
