Feature: Login

  Scenario: Login com sucesso
    Given que o usuário acessa a página de login
    When ele informa credenciais válidas
    Then o login deve ser realizado com sucesso

