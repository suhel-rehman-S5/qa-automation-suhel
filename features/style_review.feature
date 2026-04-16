Feature: Style Review

  @smoke @style-review @collection-view
  Scenario: 1.3.1 - Collection View shows threshold warning for large data set
    Given I open the Hindsighting page
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Review
    And I navigate to Collection View
    Then I should see the data threshold warning message

  @style-review @collection-view
  Scenario: 1.3.1 - Collection View does not show threshold warning for small data set
    Given I open the Hindsighting page
    And I select "123. Lovesick" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Review
    And I navigate to Collection View
    Then I should not see the data threshold warning message
