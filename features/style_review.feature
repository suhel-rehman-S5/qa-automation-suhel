Feature: Style Review

  @smoke @style-review @collection-view
  Scenario Outline: 1.3.1 - Collection View threshold warning for <product>
    Given I open the Hindsighting page
    And I select "<product>" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Review
    And I navigate to Collection View
    Then the data threshold warning should be "<expected>"

    Examples:
      | product        | expected    |
      | 048. Wovens    | visible     |
      | 123. Lovesick  | not visible |
