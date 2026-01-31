

Cypress.Commands.add("waitUntilLoginLoaded", () => {

  // Wait document ready
  cy.document().its("readyState").should("eq", "complete");

  // Wait login form muncul
  cy.get("input[name='username']", { timeout: 20000 }).should("be.visible");
  cy.get("input[name='password']").should("be.visible");

  // Wait login button muncul
  cy.contains("Log in").should("be.visible");

});
