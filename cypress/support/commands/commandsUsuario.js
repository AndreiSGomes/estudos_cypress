Cypress.Commands.add('criarUsuario', (email, administrador, failOnStatusCode = true) => {
  return cy.request({
    method: 'POST',
    url: '/usuarios',
    failOnStatusCode,
    body: {
      nome: `User_${Date.now()} QA`,
      email,
      password: '1234',
      administrador,
    },
  });
});

Cypress.Commands.add('buscarUsuario', (id, failOnStatusCode = true) => {
  return cy.request({
    method: 'GET',
    url: `/usuarios/${id}`,
    failOnStatusCode,
  });
});

Cypress.Commands.add('excluirUsuario', (id, failOnStatusCode = true) => {
  return cy.request({
    method: 'DELETE',
    url: `/usuarios/${id}`,
    failOnStatusCode,
  });
});
