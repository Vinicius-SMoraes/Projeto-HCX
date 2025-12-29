import { Given, When , Then } from "@badeball/cypress-cucumber-preprocessor";

let produtoSelecionado;

When('ele filtra os produtos por preço do maior para o menor', () => {
  cy.filtrarProdutosPorPrecoMaiorParaMenor();
});

When('adiciona o produto {string} ao carrinho', (produto) => {
  produtoSelecionado = produto;
  cy.adicionarProdutoAoCarrinho(produto);
});

Then('o produto deve ser exibido no carrinho', () => {
  cy.acessarCarrinho();
  cy.contains('.cart_item', produtoSelecionado).should('be.visible');
});