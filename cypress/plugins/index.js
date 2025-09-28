/* eslint-disable prettier/prettier */
/* eslint-disable default-param-last */
/* eslint-disable global-require */
/* eslint-disable spaced-comment */
/* eslint-disable no-var */
/* eslint-disable vars-on-top */
/* eslint-disable prefer-const */
/* eslint-disable import/no-extraneous-dependencies */
// <reference types="Cypress" />

const { codeCoverageTask } = require("@cypress/code-coverage/task");
const { registerAIOTestsPlugin } = require("cypress-aiotests-reporter/src");

const fs = require("fs-extra");
const path = require("path");
const readJson = require("readjson");
const { rmdir } = require("fs");
const pdf = require("pdf-parse");

const getLastEmail = require("../plugins/get-last-email");
const sendEmail = require("../plugins/send-email");
const createTestEmail = require("../plugins/create-account");
const parseEmail = require("../plugins/parse-email");

const webpackPreprocessor = require('@cypress/webpack-preprocessor')

// ***********************************************************
// Setting for micoo - visual testing tool
const micoocypress = require("micoocypress");

const micooption = {
    host: "https://micoo.internal.uat.bgl360.com.au/engine/",
    apiKey: "AK170829e481c28a3ae4",
    pid: "PID8b7721f9360640a6bc841db71624c906",
    buildVersion: process.env.BUILD_NUMBER
        ? process.env.BUILD_NUMBER
        : "missing versioning"
};

const cypressOption = {
    triggerVisualTesting: true,
    triggerOnAllPassed: false,
    removeScreenshotsAfterUpload: true
};
// ***********************************************************

// ***********************************************************
// This example plugins/index.js can be used to load plugins
//
// You can change the location of this file or turn off loading
// the plugins file with the 'pluginsFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/plugins-guide
// ***********************************************************

// This function is called when a project is opened or re-opened (e.g. due to
// the project's config changing)

/**
 * @type {Cypress.PluginConfig}
 */
// eslint-disable-next-line no-unused-vars

const { cloudPlugin } = require("cypress-cloud/plugin");
const cucumber = require("cypress-cucumber-preprocessor").default;
const browserify = require("@cypress/browserify-preprocessor");
const {
    addMatchImageSnapshotPlugin
} = require("cypress-image-snapshot/plugin");

const AWS = require("aws-sdk");
const { resolve } = require("path/posix");
const { reject } = require("bluebird");

const ssm = new AWS.SSM({
    region: "ap-southeast-2"
});

const allKeys = [];

const parsePdf = async (namePDFFile) => {
    const pdfPathname = path.join("./cypress/downloads", namePDFFile);
    let dataBuffer = fs.readFileSync(pdfPathname);
    // eslint-disable-next-line no-return-await
    return await pdf(dataBuffer);
    console.log("pdf buffer: " + pdf(dataBuffer));
};

const parseOnlinePdf = async (namePDFFile) => {
    // let dataBuffer = fs.readFileSync(namePDFFile);
    // eslint-disable-next-line no-return-await
    return await pdf(namePDFFile);
    console.log("pdf buffer: " + pdf(dataBuffer));
};

const getConfigurationByFile = (file) => {
    const pathToConfigFile = path.resolve(
        "cypress/config",
        `cypress.${file}.config.ts`
    );

    return !!file && fs.readFile(pathToConfigFile);
};

const { newBuild } = require("micooc");

const uploadToMicoo = async () => {
    return new Promise((resolve, reject) => {
        try {
            const host = "https://micoo.internal.uat.bgl360.com.au/engine/";
            const apiKey = "AK170829e481c28a3ae4";
            const pid = "PID8b7721f9360640a6bc841db71624c906";
            const buildVersion = process.env.BUILD_NUMBER
                ? process.env.BUILD_NUMBER
                : "missing versioning";
            const screenshotDirectory = "./micoo-screenshots";
            resolve(newBuild(host, apiKey, pid, buildVersion, screenshotDirectory));
        } catch (e) {
            reject(e);
        }
    });
}

const deleteDownloadsFolder = async (folderName) => {
    //console.log('deleting folder %s', folderName)
    return new Promise((resolve, reject) => {
        rmdir(folderName, { maxRetries: 10, recursive: true }, (err) => {
            if (err) {
                console.error(err);
                return reject(err);
            }
            resolve(null);
        });
    });
};

const deleteSpecificFileInDownloadsFolder = async (fileName) => {
    return new Promise((resolve, reject) => {
        fs.unlink(fileName, (err) => {
            if (err) {
                console.error(err);
                return reject(err);
            }
            resolve(null);
        });
    });
};

module.exports = (on, config) => {
    on('file:preprocessor', webpackPreprocessor())

    cloudPlugin(on, config);

    micoocypress(on, micooption, cypressOption);

    registerAIOTestsPlugin(on, config);
    // `on` is used to hook into various events Cypress emits
    // `config` is the resolved Cypress config
    // const options = browserify.defaultOptions;

    // options.browserifyOptions.plugin.unshift(['tsify']);
    // Or, if you need a custom tsconfig.json for your test files:
    // options.browserifyOptions.plugin.unshift(['tsify', {project: '../../tsconfig.json'}]);

    addMatchImageSnapshotPlugin(on, config);

    on("task", {
        async createTestEmail() {
            const testAccount = await createTestEmail();
            return testAccount;
        },
        async getLastEmail({ user, pass }) {
            const get_Email = await getLastEmail(user, pass);
            return get_Email;
        },
        async sendEmail({ user, pass, emailObject }) {
            const send_Email = await sendEmail(user, pass, emailObject);
            return send_Email;
        },
        async parseEmail({ message }) {
            const parse_Email = await parseEmail(message);
            return parse_Email;
        }
    });

    on("task", { codeCoverageTask });

    on("task", {
        readFileFromS3(key) {
            return new Promise((resolve, reject) => {
                var AWS = require("aws-sdk");
                AWS.config.update({ region: "ap-southeast-2" });
                const s3bucket = new AWS.S3();
                const params = {
                    Bucket: "documents.cas.bglcorp.com.au",
                    Key: key
                };
                s3bucket.getObject(params, (err, data) => {
                    if (err) {
                        return reject(err);
                    }
                    resolve(data.Body.toString());
                });
                //e.g AWS SDK command to get a organisation id from dynamodb
            });
        }
    });

    on("task", {
        download: (downloadPath) => {
            return fs.readdirSync(downloadPath);
        }
    });

    on("task", { deleteDownloadsFolder: deleteDownloadsFolder });

    on("task", {
        deleteSpecificFileInDownloadsFolder: deleteSpecificFileInDownloadsFolder
    });

    on("task", { uploadToMicoo: uploadToMicoo });

    on("task", {
        generateOTP: require("cypress-otp")
    });

    on("task", {
        fileExist(filename) {
            return fs.existsSync(filename);
        }
    });

    on("task", {
        getAWSPara(data) {
            return new Promise((resolve, reject) => {
                ssm.getParameters(data, (err, response) => {
                    if (err) {
                        return reject(err);
                    }
                    resolve(response);
                });
            });
        }
    });

    on("task", {
        getPdfContent: (namePDFFile) => {
            return parsePdf(namePDFFile);
        }
    });

    on("task", {
        getOnlinePdfContent: (namePDFFile) => {
            return parseOnlinePdf(namePDFFile);
        }
    });

    on("after:screenshot", (details) => {
        let newPath;
        // console.log(details); // print all details to terminal
        //const fileName = details.takenAt.replace(":",".") +".png"; // This fails

        // const fileName = details.specName +".1png"; // This fails
        if (details.name) {
            const fileName =
                details.name
                    .replace(/"([^"]+(?="))"/g, "$1")
                    .replace(/\s/g, "") + ".png";
            newPath = "micoo-screenshots/" + fileName;
            return new Promise((resolve, reject) => {
                // fs.rename moves the file to the existing directory 'new/path/to'
                // and renames the image to 'screenshot.png'
                fs.rename(details.path, newPath, (err) => {
                    if (err) return reject(err);
                    // because we renamed and moved the image, resolve with the new path
                    // so it is accurate in the test results
                    resolve({ path: newPath });
                });
            });
        }
    });

    on("file:preprocessor", cucumber());
    const enviroment = config.env.configFile;
    const configForEnviroment = getConfigurationByFile(enviroment);
    return configForEnviroment || config;
};
