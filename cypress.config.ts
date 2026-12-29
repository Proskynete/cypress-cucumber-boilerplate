import { defineConfig } from 'cypress';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild';

const dotenvPlugin = require('cypress-dotenv');

async function setupNodeEvents(on: Cypress.PluginEvents, config: Cypress.PluginConfigOptions) {
  await addCucumberPreprocessorPlugin(on, config);

  // cypress-dotenv loads the dotenv file into process.env; BASE_URL becomes Cypress' native baseUrl
  const _config = dotenvPlugin(config);
  _config.baseUrl = process.env.BASE_URL;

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
