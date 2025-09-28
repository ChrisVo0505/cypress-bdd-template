Feature: Login To Use Gmail
    As an abnormal user
    I want to check login function to use gmail

    Rules:
        

    Background:

    @regression
    Scenario: Login
        When I Open Bing Page
        And I Input "Cypress" To Search
        Then I Confirm 1st Result "Testing Frameworks for Javascript | Write, Run, Debug | Cypress"
