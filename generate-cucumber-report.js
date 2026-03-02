// filepath: generate-cucumber-report.js
const reporter = require('cucumber-html-reporter');

const options = {
  theme: 'bootstrap',
  jsonFile: 'reports/cucumber-report.json',
  output: 'reports/cucumber-report.html',
  reportSuiteAsScenarios: true,
  launchReport: true,
  storeScreenshots: true,   // ✅ Required to embed screenshots in the HTML report
  screenshotsDirectory: 'reports/screenshots/',
  metadata: {
    "Browser": "Chrome",
    "Platform": process.platform,
    "Executed": "Local"
  }
};

reporter.generate(options);