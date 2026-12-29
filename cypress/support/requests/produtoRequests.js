import { obterHeaders } from "../helpers/authHelper";

export function requestCriarProduto(nome, preco, descricao, qtd, token, failOnStatusCode) {

    return cy.request ({
        method: 'POST',
        url: '/produtos',
        failOnStatusCode,
        headers: obterHeaders(token),
        body: {
            nome: nome,
            preco: preco,
            descricao: descricao,
            quantidade: qtd
        }
    })
}

export function requestBuscarProduto(id, failOnStatusCode) {

    return cy.request({
        method: 'GET',
        url: `/produtos/${id}`,
        failOnStatusCode,
    });
}

export function requestDeletarProduto(id, token, failOnStatusCode) {

    return cy.request({
        method: 'DELETE',
        url: `/produtos/${id}`,
        failOnStatusCode,
        headers: obterHeaders(token)
  })
}

export function requestAtualizarProduto(id, nome, preco, descricao, qtd, token, failOnStatusCode) {

    return cy.request({
        method: 'PUT',
        url: `/produtos/${id}`,
        failOnStatusCode,
        headers: obterHeaders(token),
        body: {
            nome: nome,
            preco: preco,
            descricao: descricao,
            quantidade: qtd
        }
    })
}

