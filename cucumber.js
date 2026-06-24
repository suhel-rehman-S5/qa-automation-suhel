const environments = require('./config/environments');
const envTags = Object.keys(environments).map(k => `@${k}`).join(' or ');

const featurePaths = process.env.FEATURE_FILE
  ? [`features/${process.env.FEATURE_FILE.replace(/\.feature$/, '')}.feature`]
  : ['features/**/*.feature'];

const shared = {
  require: ['features/support/world.js', 'features/support/hooks.js', 'features/step_definitions/**/*.js'],
  paths: featurePaths,
  formatOptions: { snippetInterface: 'async-await' },
  format: [
    'progress',
    'json:reports/cucumber-report.json'
  ],
};

module.exports = {
  default: shared,
  local: { ...shared, tags: envTags },
};