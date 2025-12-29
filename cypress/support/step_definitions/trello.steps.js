import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

let response

When('eu realizo uma requisição para a API do Trello', () => {
  cy.request({
    method: 'GET',
    url: 'https://api.trello.com/1/actions/592f11060f95a3d3d46a987a'
  }).then((res) => {
    response = res
  })
})

Then('a API deve retornar status 200', () => {
  expect(response.status).to.eq(200)
})

Then('os dados da ação devem ser retornados corretamente', () => {
  expect(response.body).to.have.property('id')
  expect(response.body).to.have.property('type')
  expect(response.body).to.have.property('data')

  // validação real de conteúdo (não superficial)
  expect(response.body.data).to.have.property('list')
  expect(response.body.data.list).to.have.property('name')

  cy.log(`Nome da lista: ${response.body.data.list.name}`)
})
