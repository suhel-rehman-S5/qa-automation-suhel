Feature: Hindsighting Access

  @smoke1
  Scenario: User accesses Hindsighting and selects fiscal week
    # Authentication is handled globally in hooks
    When I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    Then I should see the check icon
    And I should see the scope text in the navbar