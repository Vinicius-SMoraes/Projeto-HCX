import { Given } from "@badeball/cypress-cucumber-preprocessor";

Given('que o usuário está logado', () => {
  cy.acessarPaginaLogin();
  cy.loginValido();
});

Given('que o usuário acessa a página de login', () =>{
  cy.acessarPaginaLogin();
  cy.loginValido();
});