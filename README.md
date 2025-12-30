# Projeto de Automação – Cypress + Cucumber (BDD)

Este projeto foi desenvolvido como parte de um desafio técnico para a vaga de QA Automation, com o objetivo de validar fluxos **Web** e **API**.

---


## Observações sobre o Ambiente de Testes

Originalmente, o projeto previa a automação do site [Automation Exercise](https://www.automationexercise.com/). No entanto, devido a dificuldade com o login optei por utilizar o [Sauce Demo](https://www.saucedemo.com/) como aplicação alvo.

---


## Tecnologias Utilizadas

- **Cypress** – Framework de automação de testes E2E
- **JavaScript** – Linguagem de programação
- **Cucumber (BDD)** – Escrita de cenários em linguagem Gherkin
- **Node.js** – Ambiente de execução

---

## Estrutura de Pastas

O projeto utiliza uma arquitetura baseada em **BDD (Behavior Driven Development)**, organizada da seguinte forma:

```text
├── cypress
│   ├── e2e
│   │   ├── api               
│   │   │   └── trello.feature
│   │   └── features          
│   │       ├── checkout.feature
│   │       ├── login.feature
│   │       └── product.feature
│   ├── fixtures              
│   │   ├── example.json
│   │   └── user.json
│   └── support            
│       ├── step_definitions 
│       ├── commands.js      
│       └── e2e.js            
├── .gitignore                
├── cypress.config.js         
├── package.json             
└── README.md                 
``` 


## Cenários Automatizados

### Testes Web – https://www.saucedemo.com/

- Login com sucesso
- Ordenação de produtos do mais caro para o mais barato
- Adição de produto ao carrinho
- Validação dos produtos no carrinho
- Fluxo completo de checkout

---

### Testes de API

- Envio de requisição **GET** para a API do Trello
- Validação do **status code 200**
- Validação do campo **`name`** da estrutura **`list`** na resposta da API

**Endpoint utilizado:**
https://api.trello.com/1/actions/592f11060f95a3d3d46a987a


---

## COMO EXECUTAR?

### Pré-requisitos

- Node.js instalado (versão recomendada: LTS 24.12.0)
- Git instalado

---

### Instalação

Clone o repositório:

git clone <URL_DO_REPOSITORIO>

npm install


## Para executar os tests

Para executar com o modo interativo do Cypress:  
dentro do terminal digite: npx cypress open   
E dentro do modo interativo selecione os testes que deseja avaliar 


Para executar em modo headless (sem a visualização direta do Cypress):  
dentro do terminal digite: npx cypress run   
E dentro do próprio terminal ira aparecer um pequeno relatório dos testes executados.



## 📌 Observações Importantes

- Os cenários de teste foram escritos utilizando **BDD (Behavior Driven Development)**, com arquivos `.feature` em linguagem **Gherkin**.

- Os testes **Web** e **API** foram implementados utilizando **Cucumber**, garantindo **padronização**, **consistência** e facilidade de manutenção em todo o projeto.

- Para os testes Web, foi utilizado o site **https://www.saucedemo.com/**, contemplando um fluxo E2E completo, desde o login até a finalização do checkout.

- Para cobrir o requisito de **busca de produto**, foi utilizada a funcionalidade de **ordenação de produtos do mais caro para o mais barato**, antes da adição ao carrinho.

- Foram utilizados **Custom Commands do Cypress** para melhorar a legibilidade dos testes e reduzir duplicação de código.





## Autor

Vinícius Da Silveira Moraes  
QA Automation Engineer  
[LinkedIn – Vinícius Moraes](https://www.linkedin.com/in/vin%C3%ADciusmoraes-/)
