// <reference types="Cypress" />

// -- Import Utilities --
import { Given, And, Then, When } from "cypress-cucumber-preprocessor/steps";
import SearchPage from "../../../support/page-objects/SearchPage";

const searchPage = new SearchPage();

before(function () {
    cy.intercept("POST", "/identity/idtokenv2").as("postResult");
});

// -- Specific Steps --
When("I Open Bing Page", () => {
    cy.visit('/')
});

And("I Input {string} To Search", search => {
    cy.waitForStableDOM();
    searchPage.getSearchInput().clear().type(`${search}`).then(() => {
        cy.contains('textarea', search).should('be.visible');
        searchPage.getSearchInput().type(`{enter}`)
        cy.title().should('eq', 'Cypress - Search');
    })
})

Then("I Confirm 1st Result {string}", (result) => {
    cy.wait("@postResult", { timeout: 100000 }).then((interception) => {
        expect(interception.response.statusCode).to.be.eq(200);
    });
    cy.get('.b_topTitle').should('have.text', result)
})