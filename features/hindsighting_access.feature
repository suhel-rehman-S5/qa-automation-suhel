Feature: Hindsighting Access

  Scenario: User accesses Hindsighting and selects fiscal week
    Given I am authenticated on the Torrid QA site
    When I open the Hindsighting page
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26"
    And I submit the form
    Then I should see the check icon
    And I should see the scope text in the navbar