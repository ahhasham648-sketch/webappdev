// Custom commands shared by the end-to-end tests.

// Signs in through the real Sign In form.
Cypress.Commands.add("signIn", (email, password) => {
  cy.visit("/signin");
  cy.get("input[name=email]").type(email);
  cy.get("input[name=password]").type(password, { log: false });
  cy.contains("button", "Sign In").click();
  cy.contains("button", "Sign out").should("be.visible");
});

// Admin credentials come from cypress.config.js `env` (Cypress 16 reads them with cy.env).
Cypress.Commands.add("signInAsAdmin", () => {
  cy.env(["adminEmail", "adminPassword"], { log: false }).then(({ adminEmail, adminPassword }) => {
    cy.signIn(adminEmail, adminPassword);
  });
  cy.get("nav").contains("Admin").should("be.visible");
});

Cypress.Commands.add("signOut", () => {
  cy.contains("button", "Sign out").click();
  cy.get("nav").contains("Sign in").should("be.visible");
});

// Clicks a button inside the card that contains the given text.
Cypress.Commands.add("clickInCard", (cardSelector, text, button) => {
  cy.contains(cardSelector, text).within(() => cy.contains("button", button).click());
});
