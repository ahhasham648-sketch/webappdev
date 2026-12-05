// End-to-end tests for the full stack portfolio.
// Each test drives the real browser UI, which calls the Express API and MongoDB.

const run = Date.now(); // makes test data unique on every run

describe("Visitor", () => {
  it("browses the pages and sees content loaded from the API", () => {
    cy.visit("/");
    cy.contains("h2", "Welcome to my personal portfolio.").should("be.visible");

    cy.get("nav").contains("About me").click();
    cy.contains("h2", "Ahmad Al-Hasham").should("be.visible");

    cy.get("nav").contains("Education").click();
    cy.get(".education-card").should("have.length.at.least", 1);

    cy.get("nav").contains("Projects").click();
    cy.get(".project-card").should("have.length.at.least", 1);
    cy.contains(".project-card", "In The Spire").should("be.visible");
    cy.contains("button", "Edit").should("not.exist"); // visitors cannot edit
    cy.screenshot("01-visitor-projects", { capture: "viewport" });
  });

  it("sends a message with the Contact form", () => {
    cy.visit("/contact");
    cy.get("input[name=firstname]").type("Cypress");
    cy.get("input[name=lastname]").type(`Visitor ${run}`);
    cy.get("input[name=email]").type("cypress.visitor@example.com");
    cy.get("input[name=phone]").type("416-555-0100");
    cy.get("textarea[name=message]").type("Hello from the Cypress end-to-end test!");
    cy.contains("button", "Send Message").click();

    cy.location("pathname").should("eq", "/");
    cy.contains("Thanks! Your message was sent.").should("be.visible");
    cy.screenshot("02-contact-sent", { capture: "viewport" });
  });
});

describe("Authentication", () => {
  it("rejects a wrong password", () => {
    cy.visit("/signin");
    cy.env(["adminEmail"]).then(({ adminEmail }) => cy.get("input[name=email]").type(adminEmail));
    cy.get("input[name=password]").type("not-the-password");
    cy.contains("button", "Sign In").click();
    cy.get("[role=alert]").should("contain", "Email and password don't match.");
  });

  it("signs up a new user who can only view the portfolio", () => {
    const email = `cypress.user.${run}@example.com`;
    cy.visit("/signup");
    cy.get("input[name=name]").type("Cypress User");
    cy.get("input[name=email]").type(email);
    cy.get("input[name=password]").type("cypress123");
    cy.get("input[name=confirmPassword]").type("cypress123");
    cy.contains("button", "Sign Up").click();

    cy.contains("Welcome, Cypress User! Your account was created.").should("be.visible");
    cy.get("nav").should("contain", "Cypress User").and("not.contain", "Messages");

    cy.get("nav").contains("Projects").click();
    cy.get(".project-card").should("have.length.at.least", 1);
    cy.contains("button", "+ Add project").should("not.exist");

    cy.visit("/messages");
    cy.contains("Admin access required.").should("be.visible");
    cy.screenshot("03-user-blocked", { capture: "viewport" });

    cy.signOut();
  });
});

describe("Admin", () => {
  beforeEach(() => cy.signInAsAdmin());

  it("creates, updates and deletes a qualification", () => {
    const title = `Cypress Certificate ${run}`;
    cy.get("nav").contains("Education").click();
    cy.contains("button", "+ Add qualification").click();
    cy.get("input[name=title]").type(title);
    cy.get("input[name=institution]").type("Cypress Academy");
    cy.get("input[name=completion]").type("2026-11-30");
    cy.get("textarea[name=description]").type("Created by an end-to-end test.");
    cy.contains("button", "Add qualification").click();
    cy.contains(".education-card", title).should("be.visible");
    cy.screenshot("04-qualification-created", { capture: "viewport" });

    cy.clickInCard(".education-card", title, "Edit");
    cy.get("input[name=title]").clear().type(`${title} (edited)`);
    cy.contains("button", "Save changes").click();
    cy.contains(".education-card", `${title} (edited)`).should("be.visible");

    cy.clickInCard(".education-card", `${title} (edited)`, "Delete");
    cy.contains(".education-card", title).should("not.exist");
  });

  it("creates, updates and deletes a project", () => {
    const title = `Cypress Project ${run}`;
    cy.get("nav").contains("Projects").click();
    cy.contains("button", "+ Add project").click();
    cy.get("input[name=title]").type(title);
    cy.get("input[name=type]").type("E2E Test");
    cy.get("input[name=completion]").type("2026-12-01");
    cy.get("input[name=tools]").type("Cypress, JavaScript");
    cy.get("textarea[name=description]").type("Created by an end-to-end test.");
    cy.contains("button", "Add project").click();
    cy.contains(".project-card", title).should("contain", "Cypress").and("contain", "JavaScript");
    cy.screenshot("05-project-created", { capture: "viewport" });

    cy.clickInCard(".project-card", title, "Edit");
    cy.get("input[name=title]").clear().type(`${title} v2`);
    cy.contains("button", "Save changes").click();
    cy.contains(".project-card", `${title} v2`).should("be.visible");

    cy.clickInCard(".project-card", `${title} v2`, "Delete");
    cy.contains(".project-card", title).should("not.exist");
  });

  it("reads, updates and deletes a contact message", () => {
    cy.get("nav").contains("Messages").click();
    cy.contains(".message-card", `Visitor ${run}`).should("contain", "Hello from the Cypress end-to-end test!");
    cy.screenshot("06-admin-messages", { capture: "viewport" });

    cy.clickInCard(".message-card", `Visitor ${run}`, "Edit");
    cy.get("input[name=phone]").clear().type("416-555-0199");
    cy.contains("button", "Save changes").click();
    cy.contains(".message-card", `Visitor ${run}`).should("contain", "416-555-0199");

    cy.clickInCard(".message-card", `Visitor ${run}`, "Delete");
    cy.contains(".message-card", `Visitor ${run}`).should("not.exist");
  });
});
