import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";


// ================= BUKA HALAMAN PET VIA MENU =================
Given("User membuka halaman pet", () => {

  // Pastikan login sukses dulu
  cy.url({ timeout: 30000 })
    .should("not.include", "/login");

  // ===== Klik Menu Pets =====
  cy.contains("a", "Pets", { timeout: 20000 })
    .should("be.visible")
    .click();

  // ===== Validasi Halaman Pets =====
  cy.url().should("include", "/petclinic/pets");

  cy.contains("Pets", { timeout: 20000 })
    .should("be.visible");

});


// ================= CREATE =================
When("User klik tombol Create", () => {

  cy.get("#createBtn", { timeout: 20000 })
    .should("be.visible")
    .click();

});


// ================= FORM =================
Then("Form Create Pet tampil", () => {

  cy.get("#layout", { timeout: 20000 })
    .should("be.visible");

});


// ================= INPUT =================
When("User isi data pet", () => {

  cy.get("#createBtn", { timeout: 20000 })
    .should("be.visible")
    .click();

  cy.get("#layout", { timeout: 20000 })
    .should("be.visible");

  // ⭐ Tunggu minimal field utama saja
  cy.get("vaadin-text-field", { timeout: 20000 })
    .should("have.length.at.least", 2);

  cy.get("vaadin-date-picker", { timeout: 20000 })
    .should("exist");

  // ================= NAME =================
  cy.get("vaadin-text-field input", { includeShadowDom: true })
    .eq(0)
    .clear()
    .type("Cypress Pet", { force: true });

  // ================= IDENTIFICATION =================
  cy.get("vaadin-text-field input", { includeShadowDom: true })
    .eq(1)
    .clear()
    .type(Date.now(), { force: true });

  // ================= BIRTH DATE =================
  cy.get("vaadin-date-picker input", { includeShadowDom: true })
    .clear()
    .type("01/01/2026", { force: true })
    .blur();

  // ⭐ fallback close overlay
  cy.get("#layout").click("topLeft", { force: true });




});


// ================= OK =================
When("User klik tombol OK", () => {

  cy.contains("vaadin-button", "OK", { timeout: 20000 })
    .should("be.visible")
    .click({ force: true });

  cy.url({ timeout: 20000 }).should("not.include", "new");

});





// ================= CANCEL =================
When("User klik tombol Cancel", () => {

  cy.get("#closeBtn")
    .should("be.visible")
    .click();

});


// ================= VALIDASI SAVE =================
Then("Data pet berhasil tersimpan", () => {

  cy.contains("Cypress Pet", { timeout: 20000 })
    .should("be.visible");

});


// ================= VALIDASI CANCEL =================
Then("Form Create tertutup", () => {

  cy.get("#layout").should("not.exist");

});
