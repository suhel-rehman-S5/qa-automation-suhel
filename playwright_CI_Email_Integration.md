# Plan: Playwright+Cucumber CI with Email Reports

Integrate Playwright+Cucumber tests into a GitHub Actions workflow that:
- Installs dependencies
- Runs tests
- Generates Cucumber reports
- Emails the report to recipients

## Steps
1. **Create GitHub Actions Workflow**
   - Add a YAML file (e.g., .github/workflows/test.yml) to define the CI pipeline.
2. **Setup Node.js and Install Dependencies**
   - Use actions/setup-node to set up Node.js.
   - Run npm ci or npm install to install dependencies.
3. **Run Playwright+Cucumber Tests**
   - Use npm scripts or direct commands to execute tests.
   - Ensure the test run generates Cucumber reports (HTML/JSON).
4. **Generate/Collect Reports**
   - Use your existing generate-cucumber-report.js or similar scripts.
   - Store reports as workflow artifacts for download.
5. **Send Report via Email**
   - Use a GitHub Action (e.g., dawidd6/action-send-mail) or a custom Node.js script to send the report.
   - Attach the HTML/JSON report to the email.
   - Configure email credentials as GitHub secrets.
6. **Configure Secrets**
   - Add email credentials (SMTP server, user, password) as repository secrets.
7. **(Optional) Notify on Failure**
   - Configure the workflow to send emails only on failure or always, as needed.

## Relevant files
- .github/workflows/test.yml — new workflow file
- package.json — ensure scripts for test and report generation
- generate-cucumber-report.js — script to generate reports
- reports/cucumber-report.html — generated report to attach
- README.md — document the CI setup and secrets

## Verification
1. Push a commit and check that the workflow runs, tests execute, and reports are generated.
2. Confirm that the email is received with the correct report attached.
3. Download artifacts from the workflow to verify report integrity.

## Decisions
- Use a GitHub Action for email (recommended for simplicity) or a custom script.
- Store sensitive data as GitHub secrets.
- Reports are sent on every run or only on failures (configurable).

## Further Considerations
1. Email provider limits: Some SMTP providers may throttle or block automated emails.
2. Report size: Large reports may need to be zipped before sending.
3. Recipients: Use a mailing list or multiple addresses as needed.
