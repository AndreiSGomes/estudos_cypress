import { obterHeaders } from "../helpers/authHelper";


Cypress.Commands.add('criarProduto', (nome, preco, descricao, qtd, token, failOnStatusCode = true) => {
  return cy.request({
    method: 'POST',
    url: '/produtos',
    failOnStatusCode,
    headers: obterHeaders(token),
    body: {
      nome,
      preco,
      descricao,
      quantidade: qtd,
    },
  });
});

Cypress.Commands.add('buscarProduto', (id, failOnStatusCode = true) => {
  return cy.request({
    method: 'GET',
    url: `/produtos/${id}`,
    failOnStatusCode,
  });
});

Cypress.Commands.add('deletarProduto', (token, id, failOnStatusCode = true) => {
  return cy.request({
    method: 'DELETE',
    url: `/produtos/${id}`,
    failOnStatusCode,
    headers: obterHeaders(token),
  });
});