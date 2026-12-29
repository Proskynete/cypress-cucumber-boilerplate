import { defineConfig } from 'cypress';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild';

const dotenvPlugin = require('cypress-dotenv');

async function setupNodeEvents(on: Cypress.PluginEvents, config: Cypress.PluginConfigOptions) {
  await addCucumberPreprocessorPlugin(on, config);

  // baseUrl precedence: --config baseUrl / cypress.config > BASE_URL (cypress-dotenv loads the dotenv file) > demo site.
  // The template falls back to a public page so it runs green without any configuration.
  const _config = dotenvPlugin(config);
  _config.baseUrl = _config.baseUrl || process.env.BASE_URL || 'https://example.cypress.io';

  on(
    'file:preprocessor',
    createBundler({
      plugins: [createEsbuildPlugin(_config)]
    })
  );

  return _config;
}

module.exports = defineConfig({
  e2e: {
    specPattern: 'cypress/e2e/features/**/*.feature',
    chromeWebSecurity: false,
    setupNodeEvents
  }
});
