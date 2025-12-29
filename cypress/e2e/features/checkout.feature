Feature: Checkout

  Scenario: Validar produto na tela de pagamento
    Given que o usuário está logado
    And adicionou o produto "Sauce Labs Backpack" ao carrinho
    When ele inicia o checkout
    And preenche os dados obrigatórios
    Then o produto deve ser exibido na tela de pagamento