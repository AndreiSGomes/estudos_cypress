Cypress.Commands.add('realizarLogin', (email, senha, failOnStatusCode = true) => {
  return cy.request({
    method: 'POST',
    url: '/login',
    failOnStatusCode,
    body: {
      email,
      password: senha,
    },
  });
});
