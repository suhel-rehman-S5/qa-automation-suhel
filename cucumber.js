export default {
  default: {
    require: ['features/support/hooks.js', 'features/step_definitions/steps.js'],
    paths: ['features/**/*.feature'],
    formatOptions: { snippetInterface: 'async-await' },
    timeout: 50000 // 30 seconds for all steps
  }
};