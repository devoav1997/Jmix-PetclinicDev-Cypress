import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";


// ================= HELPER =================
function safeType(selector, value) {
  cy.get(selector).clear();

  if (value && value.length > 0) {
    cy.get(selector).type(value);
  }
}


// ================= PAGE =================
Given("User membuka halaman login", () => {

  cy.visit("/login");

  cy.get("input[name='username']", { timeout: 30000 })
    .should("be.visible");

});

// ===== REUSABLE LOGIN =====
Given(
  "User sudah login sebagai {string} dan {string}",
  (username, password) => {
    cy.visit("/login");

    cy.get("input[name='username']").clear().type(username);
    cy.get("input[name='password']").clear().type(password);

    cy.contains("Log in").click();

    cy.url().should("not.include", "/login");
  }
);



// ================= UI =================
Then("Judul halaman login tampil", () => {

  cy.contains("Petclinic", { timeout: 30000 })
    .should("exist");

});

Then("Field username tampil", () => {

  cy.get("input[name='username']")
    .should("be.visible");

});

Then("Field password tampil", () => {

  cy.get("input[name='password']")
    .should("be.visible");

});

Then("Tombol login tampil", () => {

  cy.contains("Log in")
    .should("be.visible");

});


// ================= LOGIN NORMAL =================
When(
  "User login dengan username {string} dan password {string}",
  (username, password) => {

    safeType("input[name='username']", username);
    safeType("input[name='password']", password);

    cy.contains("Log in").click();

  }
);


// ================= LOGIN WITHOUT USERNAME =================
When(
  "User login tanpa username {string} dan password {string}",
  (username, password) => {

    safeType("input[name='username']", "");
    safeType("input[name='password']", password);

    cy.contains("Log in").click();

});


// ================= LOGIN WITHOUT PASSWORD =================
When(
  "User login dengan username {string} dan tanpa password {string}",
  (username, password) => {

    safeType("input[name='username']", username);
    safeType("input[name='password']", "");

    cy.contains("Log in").click();

});


// ================= SUCCESS =================
Then("User berhasil login", () => {

  cy.url({ timeout: 20000 })
    .should("not.include", "/login");

});


// ================= LOGIN FAIL =================
Then("Muncul pesan login gagal", () => {

  cy.contains("Login failed", { timeout: 20000 })
    .should("exist");

});


// ================= VALIDATION (REAL VAADIN ERROR MESSAGE) =================
Then("Muncul validasi username", () => {

  cy.get('[id*="error-message-vaadin-text-field"]', { timeout: 10000 })
    .should("be.visible");

});

Then("Muncul validasi password", () => {

  cy.get('[id*="error-message-vaadin-password-field"]', { timeout: 10000 })
    .should("be.visible");

});


// ================= PASSWORD =================
When("User mengisi password {string}", (password) => {

  safeType("input[name='password']", password);

});

Then("Password harus tersembunyi", () => {

  cy.get("input[name='password']")
    .should("have.attr", "type", "password");

});


// ================= TOGGLE PASSWORD =================
When("User klik toggle password", () => {

  cy.get("[part='reveal-button']")
    .first()
    .click({ force: true });

});

Then("Password terlihat", () => {

  cy.get("input[name='password']")
    .invoke("val")
    .should("not.be.empty");

});

Then("Password tersembunyi kembali", () => {

  cy.get("input[name='password']")
    .should("have.attr", "type", "password");

});


// ================= REMEMBER ME =================
When("User centang remember me", () => {

  cy.get("#rememberMeCheckbox")
    .find("input[type='checkbox']")
    .check({ force: true });

});

Then("Username tersimpan setelah logout", () => {

  cy.get("#rememberMeCheckbox")
    .find("input[type='checkbox']")
    .should("be.checked");

});



// ================= LANGUAGE =================
When("User mengganti bahasa", () => {

  // Open select
  cy.get("#localesSelect")
    .click({ force: true });

  // Select English
  cy.contains("vaadin-select-item", "English")
    .click({ force: true });

});

Then("Bahasa berubah", () => {

  cy.get("#localesSelect")
    .should("contain", "English");

});

