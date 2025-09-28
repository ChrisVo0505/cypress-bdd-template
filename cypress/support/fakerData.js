/* eslint-disable import/prefer-default-export */
import faker from "faker";

export const randomData = {
    userName: faker.internet.userName(),

    firstName: faker.name.firstName(),
    lastName: faker.name.lastName(),
    phone: faker.phone.phoneNumber(),
    addressLine: faker.address.streetName(),
    postCode: faker.random.number(9999999),
    city: faker.address.city(),
    email: faker.internet.email(),
    paragraph: faker.lorem.paragraph(),

    // -- Faker Data for Add Company Suite --
    companyAUNameAddCompany01: faker.company.companyName(),
    companyAUNameAddCompany02: faker.company.companyName(),
    companyNZNameAddCompany01: faker.company.companyName(),
    companyNZNameAddCompany02: faker.company.companyName(),
    companySGNameAddCompany01: faker.company.companyName(),
    companySGNameAddCompany02: faker.company.companyName(),
    companyUKNameAddCompany01: faker.company.companyName(),
    companyUKNameAddCompany02: faker.company.companyName(),
    companyHKNameAddCompany01: faker.company.companyName(),
    companyHKNameAddCompany02: faker.company.companyName(),
    companyBRNameAddCompany01: faker.company.companyName(),
    companyBRNameAddCompany02: faker.company.companyName(),

    // -- Faker Data for Edit Company Suite --
    companyAUNameEditCompany01: faker.company.companyName(),
    companyAUNameEditCompany02: faker.company.companyName(),
    companyNZNameEditCompany01: faker.company.companyName(),
    companyNZNameEditCompany02: faker.company.companyName(),
    companySGNameEditCompany01: faker.company.companyName(),
    companySGNameEditCompany02: faker.company.companyName(),
    companyUKNameEditCompany01: faker.company.companyName(),
    companyUKNameEditCompany02: faker.company.companyName(),
    companyHKNameEditCompany01: faker.company.companyName(),
    companyHKNameEditCompany02: faker.company.companyName(),
    companyBRNameEditCompany01: faker.company.companyName(),
    companyBRNameEditCompany02: faker.company.companyName(),

    // -- Faker Data for Name Registrations Suite --
    companyAUNameNameReg01: faker.company.companyName(),
    companyAUNameNameReg02: faker.company.companyName(),
    companyNZNameNameReg01: faker.company.companyName(),
    companyNZNameNameReg02: faker.company.companyName(),
    companySGNameNameReg01: faker.company.companyName(),
    companySGNameNameReg02: faker.company.companyName(),
    companyUKNameNameReg01: faker.company.companyName(),
    companyUKNameNameReg02: faker.company.companyName(),
    companyHKNameNameReg01: faker.company.companyName(),
    companyHKNameNameReg02: faker.company.companyName(),
    companyBRNameNameReg01: faker.company.companyName(),
    companyBRNameNameReg02: faker.company.companyName(),

    // -- Faker Data for General Details Suite --
    companyAUNameGeneralDetails01: faker.company.companyName(),
    companyAUNameGeneralDetails02: faker.company.companyName(),
    companyNZNameGeneralDetails01: faker.company.companyName(),
    companyNZNameGeneralDetails02: faker.company.companyName(),
    companySGNameGeneralDetails01: faker.company.companyName(),
    companySGNameGeneralDetails02: faker.company.companyName(),
    companyUKNameGeneralDetails01: faker.company.companyName(),
    companyUKNameGeneralDetails02: faker.company.companyName(),
    companyHKNameGeneralDetails01: faker.company.companyName(),
    companyHKNameGeneralDetails02: faker.company.companyName(),
    companyBRNameGeneralDetails01: faker.company.companyName(),
    companyBRNameGeneralDetails02: faker.company.companyName(),

    companyAUSName01: faker.company.companyName(),
    companyAUSName02: faker.company.companyName(),

    companyNZName01: faker.company.companyName(),
    companyNZName02: faker.company.companyName(),
    companyNZNumber01: faker.datatype.number(),
    companyNZNumber02: faker.datatype.number(),

    companySGName01: faker.company.companyName(),
    companySGName02: faker.company.companyName(),

    companyUKName01: faker.company.companyName(),
    companyUKName02: faker.company.companyName(),
    companyUKNumber01: faker.datatype.number(),
    companyUKNumber02: faker.datatype.number(),

    companyHKName01: faker.company.companyName(),
    companyHKName02: faker.company.companyName(),
    companyHKNumber01: faker.datatype.number(),
    companyHKNumber02: faker.datatype.number(),

    companyBRName01: faker.company.companyName(),
    companyBRName02: faker.company.companyName(),
    companyBRNumber01: faker.datatype.number(),
    companyBRNumber02: faker.datatype.number(),

    companyCorpKey: faker.datatype.number()
};
