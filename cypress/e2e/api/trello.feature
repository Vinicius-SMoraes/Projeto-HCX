Feature: Validação da API do Trello

  Scenario: Validar retorno da action do Trello
    When eu realizo uma requisição para a API do Trello
    Then a API deve retornar status 200
    And os dados da ação devem ser retornados corretamente
