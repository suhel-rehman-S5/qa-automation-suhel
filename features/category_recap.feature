Feature: Category Recap

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.1  Category Summary - Basic Functionality
  #   1   Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   2   Change the criteria for the rows displayed in the Performance Details Grid via the Group By dropdown.
  #   3   Review the New, Flow, Living on Floor Metrics.
  #   4   Navigate to Product Mix using the Fast Nav dropdown in the top ribbon.
  #   5   Navigate back to Category Summary using the Fast Nav dropdown.
  #   6   Use the Session Filters to filter by attributes.
  #   7   Select Submit after selecting desired filters.
  #   8   Remove all filters.
  #   9   Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   10  Click on headers in grid and test all functionality. (manual verification)
  #   11  Right Click in Grid and click Export.
  #   12  In Local Search, enter in search terms.
  #   13  In Local Search, 'null' out field.
  #   14  Use the search box to search for two or more things. Use ";" in between values.
  #   15  Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @category-summary @trd-qa
  Scenario: 1.4.1 - Category Summary - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "Category Summary" in Category Recap
    Then the Category Recap view should display data accurately
    # 2 - Group By changes Performance Details Grid rows
    When I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 3 - Review the New, Flow, Living on Floor Metrics
    Then the Category Recap view should display data accurately
    # 4 - Navigate to Product Mix via Fast Nav
    When I navigate to "Product Mix" via Fast Nav in Category Recap
    Then the Category Recap view should display data accurately
    # 5 - Navigate back to Category Summary via Fast Nav
    When I navigate to "Category Summary" via Fast Nav in Category Recap
    Then the Category Recap view should display data accurately
    # 6 - Open Session Filters
    When I open Category Recap Session Filters
    Then the Category Recap Session Filters should appear
    # 7 - Submit Session Filters
    When I submit the Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    # 8 - Remove all filters
    When I remove all Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    # 9 - Adjust Scope for different Start and End Week
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Category Recap view should display data accurately
    # 10 - Click headers: sort, filter, resize (manual verification)
    # 11 - Export grid data
    When I right-click the Category Recap Grid body
    And I export the Category Recap Grid as "CSV"
    Then the Category Recap "CSV" export should be triggered
    When I right-click the Category Recap Grid body
    And I export the Category Recap Grid as "Excel"
    Then the Category Recap "Excel" export should be triggered
    # 12 - Local Search
    When I search "Denim" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    # 13 - Clear Local Search
    When I clear the Category Recap Local Search
    Then the Category Recap view should display data accurately
    # 14 - Multi-term search using semicolons
    When I search "Dresses; Skirts" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    # 15 - Print icon
    When I click the Category Recap Print icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.2 / 1.4.7  Category Summary / Productivity - Configure
  #   1  Click on the Wrench Icon.
  #   2  Show or hide a metric: Click the checkbox in the "Show" column next to the metric.
  #   3  Drag & drop to reorder metrics. (manual verification)
  #   4  Hit the green check button to apply changes to view.
  #   5  Reset to default: Click the wrench icon, click "Reset", then click the green check button.
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @configure @trd-qa
  Scenario Outline: <id> - <view> - Configure
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "<view>" in Category Recap
    And I open Category Recap Configure
    Then the Category Recap view should display data accurately
    # 2 - Toggle metric visibility
    When I toggle the visibility of "Unit Sales" in Category Recap Configure
    # 3 - Drag & drop to reorder metrics (manual verification)
    # 4 - Apply changes
    And I apply Category Recap Configure changes
    Then the Category Recap view should display data accurately
    # 5 - Reset to default
    When I open Category Recap Configure
    And I reset Category Recap Configure to default
    Then the Category Recap view should display data accurately

    Examples:
      | id     | view              |
      | 1.4.2  | Category Summary  |
      | 1.4.7  | Productivity      |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.3 / 1.4.5 / 1.4.8  Category Summary / Product Mix / Productivity - Data Refresh
  #   1  Click on Group by and select a value.
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @data-refresh @trd-qa
  Scenario Outline: <id> - <view> - Data Refresh
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "<view>" in Category Recap
    And I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

    Examples:
      | id     | view              |
      | 1.4.3  | Category Summary  |
      | 1.4.5  | Product Mix       |
      | 1.4.8  | Productivity      |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.4  Product Mix - Basic Functionality
  #   1  Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   2  Select the Group By to select a different category or attribute for the View to display.
  #   3  Review the New, Flow, Living on Floor Metrics.
  #   4  Use the Session Filters to filter by attributes.
  #   5  Select Submit after selecting desired filters.
  #   6  Remove all filters.
  #   7  Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   8  Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @product-mix @trd-qa
  Scenario: 1.4.4 - Product Mix - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "Product Mix" in Category Recap
    Then the Category Recap view should display data accurately
    # 2 - Group By changes the displayed category/attribute
    When I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 3 - Review the New, Flow, Living on Floor Metrics
    Then the Category Recap view should display data accurately
    # 4 - Open Session Filters
    When I open Category Recap Session Filters
    Then the Category Recap Session Filters should appear
    # 5 - Submit Session Filters
    When I submit the Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    # 6 - Remove all filters
    When I remove all Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    # 7 - Adjust Scope for different Start and End Week
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Category Recap view should display data accurately
    # 8 - Print icon
    When I click the Category Recap Print icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.6  Productivity - Basic Functionality
  #   1   Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   2   Select the Group By to select a different category or attribute for which the View will display.
  #   3   In the legends, click on metrics to toggle / show or hide them from graphs.
  #   4   Click on the "thumbnails" to highlight corresponding data and update the Metrics Summary.
  #   5   Use Sort dropdown to sort results by metrics.
  #   6   Use the Sort Ascending/Descending Arrow to sort your results.
  #   7   Click on the Flow Status Toggles to filter products based on flow status.
  #   8   Use the Session Filters to filter by attributes.
  #   9   Select Submit after selecting desired filters.
  #   10  Remove all filters.
  #   11  Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   12  In Local Search, enter in search terms.
  #   13  Navigate to Category Summary using the Fast Nav dropdown in the top ribbon.
  #   14  Navigate back to Productivity View using the Fast Nav dropdown.
  #   15  In Local Search, 'null' out field.
  #   16  Use the search box to search for two or more things. Use ";" in between values.
  #   17  Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @productivity @trd-qa
  Scenario: 1.4.6 - Productivity - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "Productivity" in Category Recap
    Then the Category Recap view should display data accurately
    # 2 - Group By changes the displayed category/attribute
    When I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 3 - Toggle a legend item to show/hide it in the graph
    When I toggle the "# CCs" legend item in the Productivity graph
    Then the Category Recap view should display data accurately
    # 4 - Click a thumbnail to highlight corresponding graph data
    When I click a thumbnail in the Productivity view
    Then the Category Recap view should display data accurately
    # 5 - Sort by metric
    When I use the Sort dropdown to sort by a metric in Category Recap
    Then the Category Recap view should display data accurately
    # 6 - Sort ascending/descending
    When I click the Sort Direction arrow in Category Recap
    Then the Category Recap view should display data accurately
    # 7 - Flow Status Toggle
    And I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    # 8 - Open Session Filters
    When I open Category Recap Session Filters
    Then the Category Recap Session Filters should appear
    # 9 - Submit Session Filters
    When I submit the Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    # 10 - Remove all filters
    When I remove all Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    # 11 - Adjust Scope for different Start and End Week
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Category Recap view should display data accurately
    # 12 - Local Search
    When I search "Denim" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    # 13 - Navigate to Category Summary via Fast Nav
    When I navigate to "Category Summary" via Fast Nav in Category Recap
    Then the Category Recap view should display data accurately
    # 14 - Navigate back to Productivity via Fast Nav
    When I navigate to "Productivity" via Fast Nav in Category Recap
    Then the Category Recap view should display data accurately
    # 15 - Clear Local Search
    When I clear the Category Recap Local Search
    Then the Category Recap view should display data accurately
    # 16 - Multi-term search using semicolons
    When I search "Dresses; Skirts" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    # 17 - Print icon
    When I click the Category Recap Print icon
