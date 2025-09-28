/* eslint-disable prettier/prettier */
/* eslint-disable no-loop-func */
/* eslint-disable guard-for-in */
/* eslint-disable no-var */
/* eslint-disable vars-on-top */
/* eslint-disable no-restricted-syntax */

// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// -- Import Modules --
import 'cypress-slow-down/commands';
import 'cypress-file-upload';
import '@testing-library/cypress/add-commands';
import 'cypress-wait-until';

// -- Constants --
const DEFAULT_WAIT_TIME = 3000;
const DOWNLOAD_PATH = './cypress/downloads';
const PDF_TOTAL_PAGES_SELECTOR = '#pdf-total-pages';

// Passive waiting command
Cypress.Commands.add('passiveWaiting', () => {
    cy.wait(DEFAULT_WAIT_TIME);
});

// -- wait for stable DOM --
Cypress.Commands.add('waitForStableDOM', () => {
    let previousHTML
    cy.window().then((win) => {
        return new Cypress.Promise((resolve) => {
            const checkStability = () => {
                const currentHTML = win.document.documentElement.outerHTML

                if (currentHTML === previousHTML) {
                    resolve()
                } else {
                    previousHTML = currentHTML
                    setTimeout(checkStability, 100)
                }
            }

            checkStability()
        })
    })
})

// -- Utility Function to Handle PDF Tests --
const handlePDFTest = (PDF, fileName) => {
    cy.task('download', DOWNLOAD_PATH).then(pdffile => {
        const namePDFFile = fileName || pdffile.find(file => pdffile.includes(file));
        cy.uploadPDFFile(`./cypress/downloads/${namePDFFile}`).then(() => {
            cy.passiveWaiting();
            cy.get(PDF_TOTAL_PAGES_SELECTOR).invoke('text').then(totalPDFPage => {
                cy.wait(5000); // Adjust this wait as needed
                if (Cypress.env("VISUAL_TEST") === true) {
                    cy.screenshot(`${PDF}0`);
                }

                for (let n = 1; n < totalPDFPage; n += 1) {
                    cy.contains('button', 'Next').click();
                    cy.passiveWaiting();
                    if (Cypress.env("VISUAL_TEST") === true) {
                        cy.screenshot(PDF + n);
                    }
                }
            });
            cy.passiveWaiting();
            if (Cypress.env("VISUAL_TEST") === true) {
                cy.task("uploadToMicoo")
            }
        });
    });
};

// -- Command for Visual Testing PDF File --
Cypress.Commands.add('visualTestPDFFile', (PDF, fileName) => {
    cy.origin('cas360-auto-test-pdf.herokuapp.com', () => {
        cy.visit('/');
    });
    handlePDFTest(PDF, fileName)
});

// -- Command for Visual Testing PDF File with No File Name --
Cypress.Commands.add('visualTestPDFFileNoFileName', PDF => {
    cy.origin('cas360-auto-test-pdf.herokuapp.com', () => {
        cy.visit('/');
    });
    handlePDFTest(PDF)
});