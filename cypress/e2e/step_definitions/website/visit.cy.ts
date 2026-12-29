import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';

Given('First test using cucumber', () => {});

When('I visit my website', () => {
  cy.goToWebsite();
});

Then('I can find the text {string}', (text: string) => {
  cy.findByText(text).should('be.visible');
});
