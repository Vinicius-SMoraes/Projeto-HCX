Feature: Produtos

  Scenario: Pesquisar produto usando filtro e adicionar ao carrinho
    Given que o usuário está logado
    When ele filtra os produtos por preço do maior para o menor
    And adiciona o produto "Sauce Labs Backpack" ao carrinho
    Then o produto deve ser exibido no carrinho