// filepath: generate-cucumber-report.js
const reporter = require('cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

// Generate timestamp for unique report name (compact format)
const now = new Date();
const pad = n => n.toString().padStart(2, '0');
const year = now.getFullYear();
const month = pad(now.getMonth() + 1);
const day = pad(now.getDate());
const hour = pad(now.getHours());
const min = pad(now.getMinutes());
const sec = pad(now.getSeconds());
const ms = now.getMilliseconds().toString().padStart(3, '0');
const timestamp = `${year}-${month}-${day}_${hour}${min}${sec}${ms}`;
const reportFile = `reports/cucumber-report-${timestamp}.html`;

const options = {
  theme: 'bootstrap',
  jsonFile: 'reports/cucumber-report.json',
  output: reportFile,
  reportSuiteAsScenarios: true,
  launchReport: !process.env.CI,
  storeScreenshots: true,   // ✅ Required to embed screenshots in the HTML report
  screenshotsDirectory: 'reports/screenshots/',
  metadata: {
    "Browser": "Chrome",
    "Platform": process.platform,
    "Executed": "Local"
  }
};

reporter.generate(options);
console.log(`Cucumber HTML report generated: ${reportFile}`);

// --- Cleanup old reports (optional, uncomment to enable) ---
// const reportsDir = path.join(__dirname, 'reports');
// const keepLatest = 3; // Number of latest reports to keep
// const files = fs.readdirSync(reportsDir)
//   .filter(f => f.startsWith('cucumber-report-') && f.endsWith('.html'))
//   .map(f => ({
//     name: f,
//     time: fs.statSync(path.join(reportsDir, f)).mtime.getTime()
//   }))
//   .sort((a, b) => b.time - a.time);
// if (files.length > keepLatest) {
//   files.slice(keepLatest).forEach(f => {
//     fs.unlinkSync(path.join(reportsDir, f.name));
//     console.log(`Deleted old report: ${f.name}`);
//   });
// }