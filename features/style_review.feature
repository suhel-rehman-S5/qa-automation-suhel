Feature: Style Review

  # ── 1.3.1 Items Threshold ───────────────────────────────────────────────────

  @smoke @style-review @threshold
  Scenario Outline: 1.3.1 - Collection View threshold warning for <product>
    Given I open the "Bottom Up" module
    And I select "<product>" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the data threshold warning should be "<expected>"

    Examples:
      | product       | expected    |
      | 048. Wovens   | visible     |
      | 123. Lovesick | not visible |

  # ── 1.3.2 Collection View - Basic Functionality ──────────────────────────────

  @style-review @collection-view
  Scenario: 1.3.2 - Collection View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I use the Sort dropdown to sort by a metric in Style Review
    Then the Style Review view should display data accurately
    When I click the Sort Direction arrow in Style Review
    Then the Style Review view should display data accurately
    When I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I navigate to "Canvas View" via Fast Nav in Style Review
    Then the Style Review view should display data accurately
    When I navigate to "Collection View" via Fast Nav in Style Review
    Then the Style Review view should display data accurately
    When I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Style Review Session Filters
    Then the Style Review Session Filters should appear
    When I submit the Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "Denim" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "Red; Blue" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I click the Style Review Print icon

  # ── 1.3.3 Collection View - Data Refresh ─────────────────────────────────────

  @style-review @data-refresh
  Scenario: 1.3.3 - Collection View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    And I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

  # ── 1.3.4 Canvas View - Basic Functionality ──────────────────────────────────

  @style-review @canvas-view
  Scenario: 1.3.4 - Canvas View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Canvas View" in Style Review
    Then the Style Review view should display data accurately
    When I use the Sort dropdown to sort by a metric in Style Review
    Then the Style Review view should display data accurately
    When I click the Sort Direction arrow in Style Review
    Then the Style Review view should display data accurately
    When I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Style Review Session Filters
    Then the Style Review Session Filters should appear
    When I submit the Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    When I navigate to "Collection View" via Fast Nav in Style Review
    Then the Style Review view should display data accurately
    When I navigate to "Canvas View" via Fast Nav in Style Review
    Then the Style Review view should display data accurately
    When I remove all Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "Denim" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "Red; Blue" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I click the Style Review Print icon

  # ── 1.3.5 Canvas View - Data Refresh ─────────────────────────────────────────

  @style-review @data-refresh
  Scenario: 1.3.5 - Canvas View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Canvas View" in Style Review
    And I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

  # ── 1.3.6 Summary View - Basic Functionality ─────────────────────────────────

  @style-review @summary-view
  Scenario: 1.3.6 - Summary View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Summary View" in Style Review
    Then the Style Review view should display data accurately
    And the Style Review view shows Star Metric values
    When I use the Sort dropdown to sort by a metric in Style Review
    Then the Style Review view should display data accurately
    When I click the Sort Direction arrow in Style Review
    Then the Style Review view should display data accurately
    When I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Style Review Session Filters
    Then the Style Review Session Filters should appear
    When I submit the Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "Denim" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "Red; Blue" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I click the Style Review Print icon

  # ── 1.3.7 Summary View - Configure ───────────────────────────────────────────

  @style-review @summary-view
  Scenario: 1.3.7 - Summary View - Configure
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Summary View" in Style Review
    And I open Style Review Configure
    Then the Style Review view should display data accurately
    When I toggle the visibility of "FGM %" in Style Review Configure
    And I apply Style Review Configure changes
    Then the Style Review view should display data accurately
    When I open Style Review Configure
    And I reset Style Review Configure to default
    Then the Style Review view should display data accurately

  # ── 1.3.8 Summary View - Data Refresh ────────────────────────────────────────

  @style-review @data-refresh
  Scenario: 1.3.8 - Summary View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Summary View" in Style Review
    And I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

  # ── 1.3.9 Grid View - Basic Functionality ────────────────────────────────────

  @style-review @grid-view
  Scenario: 1.3.9 - Grid View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Grid View" in Style Review
    Then the Style Review view should display data accurately
    When I click an item in the Style Review Companion View
    Then the corresponding Style Review Grid row should be highlighted
    When I click a row in the Style Review Grid
    Then the corresponding Style Review Companion View item should be highlighted
    When I use the Sort dropdown to sort by a metric in Style Review
    Then the Style Review view should display data accurately
    When I minimize the Style Review Companion View
    Then the Style Review Companion View should be minimized
    When I expand the Style Review Companion View
    Then the Style Review view should display data accurately
    When I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Style Review Session Filters
    Then the Style Review Session Filters should appear
    When I submit the Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "Denim" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "Red; Blue" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I right-click the Style Review Grid body
    And I export the Style Review Grid as "CSV"
    Then the Style Review "CSV" export should be triggered
    When I right-click the Style Review Grid body
    And I export the Style Review Grid as "Excel"
    Then the Style Review "Excel" export should be triggered

  # ── 1.3.10 Grid View - Configure ─────────────────────────────────────────────

  @style-review @grid-view
  Scenario: 1.3.10 - Grid View - Configure
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Grid View" in Style Review
    And I open Style Review Configure
    Then the Style Review view should display data accurately
    When I toggle the visibility of "FGM %" in Style Review Configure
    And I apply Style Review Configure changes
    Then the Style Review view should display data accurately
    When I open Style Review Configure
    And I reset Style Review Configure to default
    Then the Style Review view should display data accurately
    When I open Style Review Configure
    And I search "Sales" in the Style Review Configure search box
    And I toggle the visibility of "R$ Sales" in Style Review Configure
    And I toggle the visibility of "R$ Sales" in Style Review Configure
    And I apply Style Review Configure changes
    Then the Style Review view should display data accurately
    When I open Style Review Configure
    And I apply Style Review Configure changes
    And I save a Style Review Configure Favorite named "SR Test Favorite"
    When I navigate to "Summary View" in Style Review
    And I navigate to "Grid View" in Style Review
    Then the Style Review "SR Test Favorite" favorite should still be selected

  # ── 1.3.11 Grid View - Data Refresh ──────────────────────────────────────────

  @style-review @data-refresh
  Scenario: 1.3.11 - Grid View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Grid View" in Style Review
    And I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

  # ── 1.3.12 Flow Type - Basic Functionality ───────────────────────────────────

  @style-review @flow-type
  Scenario: 1.3.12 - Flow Type - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Flow Type" in Style Review
    Then the Style Review view should display data accurately
    When I use the Sort dropdown to sort by a metric in Style Review
    Then the Style Review view should display data accurately
    When I click the Sort Direction arrow in Style Review
    Then the Style Review view should display data accurately
    When I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Style Review Session Filters
    Then the Style Review Session Filters should appear
    When I submit the Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "Denim" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "Red; Blue" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I click the Style Review Print icon

  # ── 1.3.13 Flow Type View - Configure ────────────────────────────────────────

  @style-review @flow-type
  Scenario: 1.3.13 - Flow Type View - Configure
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Flow Type" in Style Review
    And I open Style Review Configure
    Then the Style Review view should display data accurately
    When I toggle the visibility of "FGM %" in Style Review Configure
    And I apply Style Review Configure changes
    Then the Style Review view should display data accurately
    When I open Style Review Configure
    And I reset Style Review Configure to default
    Then the Style Review view should display data accurately

  # ── 1.3.14 Flow Type - Data Refresh ──────────────────────────────────────────

  @style-review @data-refresh
  Scenario: 1.3.14 - Flow Type View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Flow Type" in Style Review
    And I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

  # ── 1.3.15 Top TY vs LY - Basic Functionality ────────────────────────────────

  @style-review @top-ty-vs-ly
  Scenario: 1.3.15 - Top TY vs LY - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Top TY vs LY" in Style Review
    Then the Style Review view should display data accurately
    When I use the Sort dropdown to sort by a metric in Style Review
    Then the Style Review view should display data accurately
    When I click the Sort Direction arrow in Style Review
    Then the Style Review view should display data accurately
    When I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Style Review Session Filters
    Then the Style Review Session Filters should appear
    When I submit the Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "Denim" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "Red; Blue" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I click the Style Review Print icon

  # ── 1.3.16 Top TY vs LY View - Configure ────────────────────────────────────

  @style-review @top-ty-vs-ly
  Scenario: 1.3.16 - Top TY vs LY View - Configure
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Top TY vs LY" in Style Review
    And I open Style Review Configure
    Then the Style Review view should display data accurately
    When I toggle the visibility of "FGM %" in Style Review Configure
    And I apply Style Review Configure changes
    Then the Style Review view should display data accurately
    When I open Style Review Configure
    And I reset Style Review Configure to default
    Then the Style Review view should display data accurately

  # ── 1.3.17 Top TY vs LY - Data Refresh ──────────────────────────────────────

  @style-review @data-refresh
  Scenario: 1.3.17 - Top TY vs LY View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Top TY vs LY" in Style Review
    And I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
