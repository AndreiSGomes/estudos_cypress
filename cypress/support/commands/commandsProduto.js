import {
  requestCriarProduto,
  requestBuscarProduto,
  requestDeletarProduto,
  requestAtualizarProduto
} from "../requests/produtoRequests"


Cypress.Commands.add('criarProduto', (nome, preco, descricao, qtd, token, failOnStatusCode = true) => {
  return requestCriarProduto(nome, preco, descricao, qtd, token, failOnStatusCode);
});

Cypress.Commands.add('buscarProduto', (id, failOnStatusCode = true) => {
  return requestBuscarProduto(id, failOnStatusCode)
});

Cypress.Commands.add('deletarProduto', (id, token, failOnStatusCode = true) => {
  return requestDeletarProduto(id, token, failOnStatusCode)
});

Cypress.Commands.add('atualizarProduto', (id, nome, preco, descricao, qtd, token, failOnStatusCode = true) => {
  return requestAtualizarProduto(id, nome, preco, descricao, qtd, token, failOnStatusCode)
}); 