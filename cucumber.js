export default {
  default: {
    require: ['features/support/hooks.js', 'features/step_definitions/steps.js'],
    paths: ['features/**/*.feature'],
    formatOptions: { snippetInterface: 'async-await' },
    defaultTimeout: 50000 // 50 seconds for all steps
  }
};