/* eslint-disable prettier/prettier */
/* eslint-disable no-else-return */
/* eslint-disable no-inner-declarations */
import { jwtDecode } from "jwt-decode";
import { configure } from "@testing-library/cypress";

// -- Configure For Cypress Testing Library --
configure({ testIdAttribute: "id" });