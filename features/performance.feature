@trd-qa
Feature: Performance

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.1  Pareto Summary - Basic Functionality
  #   1   Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   2   Click on the Flow Status Toggles to filter products based on flow status.
  #   3   Navigate to Pareto Details using the Fast Nav dropdown in the top ribbon.
  #   4   Navigate back to Pareto Summary using the Fast Nav dropdown.
  #   5   Use the Session Filters to filter by attributes.
  #   6   Select Submit after selecting desired filters.
  #   7   Remove all filters.
  #   8   Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   9   Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-summary
  Scenario: 1.5.1 - Pareto Summary - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Summary" in Performance
    Then the Performance view should display data accurately
    # 2 - Flow Status Toggle
    When I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    # 3 - Navigate to Pareto Details via Fast Nav
    When I navigate to "Pareto Details" via Fast Nav in Performance
    Then the Performance view should display data accurately
    # 4 - Navigate back to Pareto Summary via Fast Nav
    When I navigate to "Pareto Summary" via Fast Nav in Performance
    Then the Performance view should display data accurately
    # 5 - Open Session Filters
    When I open Performance Session Filters
    Then the Performance Session Filters should appear
    # 6 - Submit Session Filters
    When I submit the Performance Session Filters
    Then the data should refresh with a spinner and check icon
    # 7 - Remove all filters
    When I remove all Performance Session Filters
    Then the data should refresh with a spinner and check icon
    # 8 - Adjust Scope for different Start and End Week
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Performance view should display data accurately
    # 9 - Print icon
    When I click the Performance Print icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.2  Pareto Summary - Data Refresh
  #   1  Click on a Flow Status Toggle.
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-summary @data-refresh
  Scenario: 1.5.2 - Pareto Summary - Data Refresh
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Summary" in Performance
    And I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.3  Pareto Details - Basic Functionality
  #   1   Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   2   Select a different portion of the hectogram at the top of the View to see new Choices.
  #   3   In each graphs legend, click on metrics to toggle / show or hide them from the graph.
  #   4   Review the Macro Summary at the bottom of screen.
  #   5   Navigate / Select a new thumbnail.
  #   6   Use the Session Filters to filter by attributes.
  #   7   Select Submit after selecting desired filters.
  #   8   Remove all filters.
  #   9   Select the Configure button to select a different category or attribute for which the View will display.
  #   10  Use Sort dropdown to sort results by metrics.
  #   11  Use the Sort Ascending/Descending Arrow to sort your results.
  #   12  Review the New, Flow, Living on Floor Metrics.
  #   13  In Local Search, enter in search terms.
  #   14  In Local Search, 'null' out field.
  #   15  Use the search box to search for two or more things. Use ";" in between values.
  #   16  Select the Store Group button.
  #   17  Close the Store Group view.
  #   18  Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   19  Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details
  Scenario: 1.5.3 - Pareto Details - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    Then the Performance view should display data accurately
    # 2 - Select a different portion of the hectogram
    When I select a different portion of the hectogram
    Then the Performance view should display data accurately
    # 3 - Toggle a legend item to show/hide it in the graph
    When I toggle the "R$ Sales" legend item in the Pareto Details graph
    Then the Performance view should display data accurately
    # 4 - Review the Macro Summary
    Then the Performance view should display data accurately
    # 5 - Select a new thumbnail
    When I select a different thumbnail in Pareto Details
    Then the Performance view should display data accurately
    # 6 - Open Session Filters
    When I open Performance Session Filters
    Then the Performance Session Filters should appear
    # 7 - Submit Session Filters
    When I submit the Performance Session Filters
    Then the data should refresh with a spinner and check icon
    # 8 - Remove all filters
    When I remove all Performance Session Filters
    Then the data should refresh with a spinner and check icon
    # 9 - Configure: toggle a metric's visibility
    When I open Performance Configure
    And I toggle the visibility of "FGM %" in Performance Configure
    And I apply Performance Configure changes
    Then the Performance view should display data accurately
    # 10 - Sort by metric
    When I use the Sort dropdown to sort by a metric in Performance
    Then the Performance view should display data accurately
    # 11 - Sort ascending/descending
    When I click the Sort Direction arrow in Performance
    Then the Performance view should display data accurately
    # 12 - Review the New, Flow, Living on Floor Metrics (manual verification)
    # 13 - Local Search
    When I search "Denim" in Performance Local Search
    Then the Performance view should display data accurately
    # 14 - Clear Local Search
    When I clear the Performance Local Search
    Then the Performance view should display data accurately
    # 15 - Multi-term search using semicolons
    When I search "Dresses; Skirts" in Performance Local Search
    Then the Performance view should display data accurately
    # 16 - Open Store Group view
    When I open the Store Group view
    Then the Performance view should display data accurately
    # 17 - Close Store Group view
    When I close the Store Group view
    Then the Performance view should display data accurately
    # 18 - Adjust Scope for different Start and End Week
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Performance view should display data accurately
    # 19 - Print icon
    When I click the Performance Print icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.4  Pareto Details View - Configure
  #   1  Click on the Wrench Icon.
  #   2  Show or hide a metric: Click the checkbox in the "Show" column next to the metric.
  #   3  Drag & drop to reorder metrics. (manual verification)
  #   4  Hit the green check button to apply changes to view.
  #   5  Reset to default: Click the wrench icon, click "Reset", then click the green check button.
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details @configure
  Scenario: 1.5.4 - Pareto Details View - Configure
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    And I open Performance Configure
    Then the Performance view should display data accurately
    # 2 - Toggle metric visibility
    When I toggle the visibility of "FGM %" in Performance Configure
    # 3 - Drag & drop to reorder metrics (manual verification)
    # 4 - Apply changes
    And I apply Performance Configure changes
    Then the Performance view should display data accurately
    # 5 - Reset to default
    When I open Performance Configure
    And I reset Performance Configure to default
    Then the Performance view should display data accurately

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.5  Pareto Details View - Data Refresh
  #   1  Click on a Flow Status Toggle.
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details @data-refresh
  Scenario: 1.5.5 - Pareto Details View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    And I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
