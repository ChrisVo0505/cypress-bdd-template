/* eslint-disable prettier/prettier */

// ***********************************************************
// This example support/index.js is processed and
// loaded automatically before your test files.
// ***********************************************************

import "./commands";
import "./utils";
import "./testFilters";
import "cypress-plugin-api";
import "cypress-xpath";
import "cypress-real-events/support";
import "@cypress/code-coverage/support";
import 'cypress-map';

let id_cookie;

Cypress.on("uncaught:exception", (err, runnable) => {
    // Prevent Cypress from failing the test on uncaught exceptions
    return false;
});

// beforeEach(() => {
// const env = Cypress.env("environment");
// const tag = Cypress.env("TAGS");

// const loginProcess = (loginData) => {
//     cy.login.SSOLogin(
//         loginData.email,
//         loginData.password,
//         loginData.clientId,
//         loginData.userSecret,
//         loginData.cognitoAddress,
//         loginData.ssoServer
//     );
//     cy.log(`***--- Selecting SSO firm ----***`);

//     cy.firmLogin('firm', loginData.ssoServer)

//     cy.passiveWaiting();
//     cy.getCookies("id").then((idCookie) => {
//         if (idCookie.length > 0) {
//             id_cookie = idCookie[0].value !== "cvo@bglcorp.com.au"
//                 ? idCookie[0].value
//                 : idCookie[1].value;
//         }
//     });
// };

// if (env === "uat" || env === "uat-sg") {
//     cy.fixture("config-uat").then(loginProcess);
// } else if (env === "production") {
//     cy.fixture("config-production").then(loginProcess);
// }
// });

Cypress.on("window:before:load", (window) => {
    const original = window.EventTarget.prototype.addEventListener;

    window.EventTarget.prototype.addEventListener = function (type, ...args) {
        if (type !== "beforeunload") {
            return original.apply(this, [type, ...args]);
        }
    };

    Object.defineProperty(window, "onbeforeunload", {
        get: () => { },
        set: () => { }
    });
});