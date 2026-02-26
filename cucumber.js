console.log("Loaded [cucumber.js](http://_vscodecontentref_/6) config");
module.exports = {
  default: {
    require: ['features/support/hooks.js', 'features/step_definitions/steps.js'],
    paths: ['features/**/*.feature'],
    formatOptions: { snippetInterface: 'async-await' },
    format: [
      'progress', // or 'summary'
      'json:reports/cucumber-report.json'
    ],
    // defaultTimeout: 50000 // (optional, not needed for step timeouts)
  }
};