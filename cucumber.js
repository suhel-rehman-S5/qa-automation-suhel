const environments = require('./config/environments');
const envTags = Object.keys(environments).map(k => `@${k}`).join(' or ');

const shared = {
  require: ['features/support/world.js', 'features/support/hooks.js', 'features/step_definitions/**/*.js'],
  paths: ['features/**/*.feature'],
  formatOptions: { snippetInterface: 'async-await' },
  format: [
    'progress',
    'json:reports/cucumber-report.json'
  ],
};

module.exports = {
  default: shared,
  local: { ...shared, tags: envTags },
  scr: { ...shared, paths: ['features/style_color_review.feature'] },
  sr:  { ...shared, paths: ['features/style_review.feature'] },
};