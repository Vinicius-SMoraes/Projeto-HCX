import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

let produtoSelecionado;


Given('adicionou o produto {string} ao carrinho', (produto) => {
  produtoSelecionado = produto;
  cy.filtrarProdutosPorPrecoMaiorParaMenor();
  cy.adicionarProdutoAoCarrinho(produto);
  cy.acessarCarrinho();
});

When('ele inicia o checkout', () => {
  cy.iniciarCheckout();
});

When('preenche os dados obrigatórios', () => {
  cy.preencherDadosCheckout();
  cy.continuarCheckout();
});

Then('o produto deve ser exibido na tela de pagamento', () => {
  cy.contains('.cart_item', produtoSelecionado).should('be.visible');
});
