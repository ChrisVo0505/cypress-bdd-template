/* eslint-disable prettier/prettier */
class SearchPage {
    getSearchInput() {
        return cy.get('[inputmode="search"]')
    }
}
export default SearchPage;
