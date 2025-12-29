import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";



When("ele informa credenciais válidas", () => {
  cy.loginValido();
});

Then("o login deve ser realizado com sucesso", () => {
  cy.contains('Swag Labs').should('be.visible');
});
