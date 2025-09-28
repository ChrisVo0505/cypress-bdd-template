/* eslint-disable global-require */
/* eslint-disable import/extensions */
/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable prettier/prettier */
import { defineConfig } from 'cypress';

export default defineConfig({
    projectId: 'cas360-auto-test',
    env: {
        coverage: false,
        isVisualSnap: false,
        grepOmitFiltered: true,
        grepFilterSpecs: true,
    },
    retries: {
        runMode: 0,
        openMode: 0,
    },
    taskTimeout: 100000,
    numTestsKeptInMemory: 0,
    defaultCommandTimeout: 1000000,
    videoUploadOnPasses: false,
    viewportWidth: 1280,
    viewportHeight: 720,
    chromeWebSecurity: false,
    pageLoadTimeout: 1000000,
    screenshotsFolder: './cypress/screenshots',
    video: false,
    screenshotOnRunFailure: true,
    customSnapshotsDir: 'cypress/snapshots',
    reporter: 'cypress-multi-reporters',
    // reporter: 'mocha-multi-reporters',
    reporterOptions: {
        // configFile: "cypress-reporters.json",
        // reporterEnabled: 'mochawesome',
        mochawesomeReporterOptions: {
            reportDir: 'cypress/reports/mocha',
            quite: false,
            overwrite: false,
            html: false,
            json: false,
        },
    },
    e2e: {
        // We've imported your old cypress plugins here.
        // You may want to clean this up later by importing these.
        setupNodeEvents(on, config) {
            return require('./cypress/plugins/index.js')(on, config);
        },
        baseUrl: 'https://www.bing.com/',
        // baseUrl: "https://dashboard.cypress.io",
        // baseUrl: "https://www.guerrillamail.com/it",
        experimentalMemoryManagement: true,
        experimentalWebKitSupport: true,
        specPattern: 'cypress/tests/**/**/*.feature',
    },
});
