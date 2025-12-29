// Comandos de login 
Cypress.Commands.add('acessarPaginaLogin', () => {
  cy.visit('/');
});


Cypress.Commands.add('loginValido', () => {
  cy.get('#user-name').type('standard_user');
  cy.get('#password').type('secret_sauce');
  cy.get('#login-button').click();

  cy.garantirPaginaDeProdutos();
});
// ---------------------------------------------------------------

// Comando de filtragem e adição ao carrinho 
Cypress.Commands.add('filtrarProdutosPorPrecoMaiorParaMenor', () => {
  cy.get('select[data-test="product-sort-container"]')
    .should('be.visible')
    .select('hilo');
});


Cypress.Commands.add('adicionarProdutoAoCarrinho',(produto)=>{
   cy.contains('.inventory_item', produto)
    .find('button')
    .click();
});

Cypress.Commands.add('acessarCarrinho', () => {
  cy.get('.shopping_cart_link').click();
});


Cypress.Commands.add('garantirPaginaDeProdutos', () => {
  cy.url().should('include', '/inventory.html');
  cy.contains('.title', 'Products', { timeout: 10000 })
    .should('be.visible');
});
// ---------------------------------------------------------------

// Comandos do Checkout

Cypress.Commands.add('iniciarCheckout', () => {
  cy.get('[data-test="checkout"]').should('be.visible').click();
});

Cypress.Commands.add('preencherDadosCheckout', () => {
  cy.get('[data-test="firstName"]').type('Vinicius');
  cy.get('[data-test="lastName"]').type('Moraes');
  cy.get('[data-test="postalCode"]').type('12345');
});

Cypress.Commands.add('continuarCheckout', () => {
  cy.get('[data-test="continue"]').click();
});

