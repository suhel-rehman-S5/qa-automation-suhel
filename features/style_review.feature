Feature: Style Review

  # @smoke @style-review @collection-view
  # Scenario Outline: 1.3.1 - Collection View threshold warning for <product>
  #   Given I open the "Bottom Up" module
  #   And I select "<product>" as Product
  #   And I select "Torrid" as Location
  #   And I open the Hindsighting period date picker
  #   And I select fiscal week "2024-W26" to "2024-W30"
  #   And I submit the form
  #   When I navigate to Style Review
  #   And I navigate to Collection View
  #   Then the data threshold warning should be "<expected>"

  #   Examples:
  #     | product        | expected    |
  #     | 048. Wovens    | visible     |
  #     | 123. Lovesick  | not visible |

  @style-review @data-refresh
  Scenario Outline: <id> - <view> - Data Refresh
    Given I open the "Bottom Up" module
    And I select "DP-101 STOCKHOLDER DISCOUNT" as Product
    And I select "Belk" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "<view>" in Style Review
    And I select "<groupBy>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

    Examples:
      | id     | view            | groupBy   |
      # | 1.3.3  | Collection View | Back Type |
      # | 1.3.5  | Canvas View     | Back Type |
      # | 1.3.8  | Summary View    | Back Type |
      | 1.3.11 | Grid View       | Back Type |

  # @style-review @data-refresh @wip
  # Scenario Outline: <id> - <view> - Data Refresh
  #   Given I open the "Bottom Up" module
  #   And I select "048. Wovens" as Product
  #   And I select "Torrid" as Location
  #   And I open the Hindsighting period date picker
  #   And I select fiscal week "2024-W26" to "2024-W30"
  #   And I submit the form
  #   When I navigate to Style Review
  #   And I navigate to "<view>" in Style Review
  #   And I click the "<toggle>" Flow Status Toggle
  #   # Then the data should refresh with a spinner and check icon

  #   Examples:
  #     | id     | view         | toggle |
  #     | 1.3.14 | Flow Type    | New    |
  #     | 1.3.17 | Top TY vs LY | New    |
