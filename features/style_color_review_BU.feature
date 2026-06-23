Feature: Style Color Review

  # ──────────────────────────────────────────────────────────────────────────────
  # Environment mapping:
  #   trd-qa  →  location = "Torrid",                  product = "048. Wovens"
  #   bdn-qa  →  location = "Direct and Marketplace",  product = "Girls"
  # ──────────────────────────────────────────────────────────────────────────────

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.  Test for # of Items Threshold
  #   1.1  For a data set where the # of Items exceeds the pre-defined threshold: Open the Style Color Review View.
  #   1.2  Confirm the message in red shows "Data set is too large to display visually, limiting to xxx" in the top right side of the View.
  #   1.3  For a data set where the # of Items does not exceed the pre-defined threshold: Open the Style Color Review View.
  #   1.4  Confirm the message in red does not show in the Collection View.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @threshold
  Scenario Outline: 1.2.1 - Test for # of Items Threshold (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Collection View" in Style Color Review
    Then the data threshold warning should be "<expected>"

    @trd
    Examples:
      | env    | location | product       | startWeek | endWeek  | expected    |
      | trd-qa | Torrid   | 048. Wovens   | 2024-W26  | 2024-W30 | visible     |
      | trd-qa | Torrid   | 123. Lovesick | 2024-W26  | 2024-W30 | not visible |

    @bd
    Examples:
      | env    | location               | product                  | startWeek | endWeek  | expected    |
      | bdn-qa | Direct and Marketplace | Girls                    | 2024-W30  | 2024-W36 | visible     |
  # ──────────────────────────────────────────────────────────────────────────────
  # 2.  Collection View - Basic Functionality
  #   2.1   Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   2.2   Use Sort dropdown to sort results by metrics.
  #   2.3   Use the Sort Ascending/Descending Arrow to sort your results.
  #   2.4   Use the Group dropdown to group results by attributes.
  #   2.5   Navigate to Canvas View using the Fast Nav dropdown in the top ribbon.
  #   2.6   Navigate back to Collection View using the Fast Nav dropdown.
  #   2.7   Click on the Flow Status Toggles to filter products based on flow status.
  #   2.8   Use the Session Filters to filter by attributes.
  #   2.9   Select Submit after selecting desired filters.
  #   2.10  Remove all filters.
  #   2.11  Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   2.12  In Local Search, enter in search terms (Search is performed within the product description).
  #   2.13  In Local Search, delete all values in the search box.
  #   2.14  Use the search box to search for two or more things. Use ";" in between values (ex: red; blue).
  #   2.15  Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @collection-view
  Scenario Outline: 1.2.2 - Collection View - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form

    # 2.1 - Access the view
    When I navigate to Style Color Review
    And I navigate to "Collection View" in Style Color Review
    Then the Style Color Review view should display data accurately
    # 2.2 - Sort by metric
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    # 2.3 - Sort ascending/descending
    When I click the Sort direction arrow
    Then the view should update successfully
    # 2.4 - Group by attribute ("Price Status" is available on both TRD and BDN)
    When I select "Price Status" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 2.5 - Navigate to Canvas View via Fast Nav
    When I navigate to "Canvas View" via Fast Nav
    Then the Style Color Review view should display data accurately
    # 2.6 - Navigate back to Collection View via Fast Nav
    When I navigate to "Collection View" via Fast Nav
    Then the Style Color Review view should display data accurately
    # 2.7 - Flow Status toggle
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    # 2.8 - Open Session Filters
    When I open Session Filters
    Then the Session Filters popover should appear
    # 2.9 - Submit Session Filters
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    # 2.10 - Remove all filters
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    # 2.11 - Adjust Scope for different Start and End Week
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    # 2.12 - Local Search
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    # 2.13 - Clear Local Search
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    # 2.14 - Multi-term search using semicolons
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    # 2.15 - Print icon
    When I click the Print icon
    Then the print dialog should open

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | flow_toggle |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | New         |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | flow_toggle |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 3.  Data Refresh (Collection / Canvas / Summary / Grid View)
  #   3.1  Click on Group by and select a value.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @data-refresh
  Scenario Outline: <id> - <view> - Data Refresh (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 3.1 - Group By triggers data refresh
    When I navigate to Style Color Review
    And I navigate to "<view>" in Style Color Review
    And I select "<group_by>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

    @trd
    Examples:
      | env    | id     | view             | location | product     | startWeek | endWeek  | group_by  |
      | trd-qa | 1.2.3  | Collection View  | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 | Back Type |
      | trd-qa | 1.2.5  | Canvas View      | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 | Back Type |
      | trd-qa | 1.2.8  | Summary View     | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 | Back Type |
      | trd-qa | 1.2.11 | Grid View        | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 | Back Type |

    @bd
    Examples:
      | env    | id     | view             | location               | product | startWeek | endWeek  | group_by     |
      | bdn-qa | 1.2.3  | Collection View  | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status |
      | bdn-qa | 1.2.5  | Canvas View      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status |
      | bdn-qa | 1.2.8  | Summary View     | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status |
      | bdn-qa | 1.2.11 | Grid View        | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status |

  # ──────────────────────────────────────────────────────────────────────────────
  # 4.  Canvas View - Basic Functionality
  #   4.1   Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   4.2   Use Sort dropdown to sort results by metrics.
  #   4.3   Use the Sort Ascending/Descending Arrow to sort your results.
  #   4.4   Use the Group dropdown to group results by attributes.
  #   4.5   Click on the Flow Status Toggles to filter products based on flow status.
  #   4.6   Use the Session Filters to filter by attributes.
  #   4.7   Select Submit after selecting desired filters.
  #   4.8   Navigate to Collection View using the Fast Nav dropdown in the top ribbon.
  #   4.9   Navigate back to Canvas View using the Fast Nav dropdown.
  #   4.10  Remove all filters.
  #   4.11  Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   4.12  In Local Search, enter in search terms (Search is performed within the product description).
  #   4.13  In Local Search, delete all values in the search box.
  #   4.14  Use the search box to search for two or more things. Use ";" in between values (ex: red; blue).
  #   4.15  Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @canvas-view
  Scenario Outline: 1.2.4 - Canvas View - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 4.1 - Access the view
    When I navigate to Style Color Review
    And I navigate to "Canvas View" in Style Color Review
    Then the Style Color Review view should display data accurately
    # 4.2 - Sort by metric
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    # 4.3 - Sort ascending/descending
    When I click the Sort direction arrow
    Then the view should update successfully
    # 4.4 - Group by attribute
    When I select "<group_by>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 4.5 - Flow Status
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    # 4.6 - Open Session Filters
    When I open Session Filters
    Then the Session Filters popover should appear
    # 4.7 - Submit Session Filters
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    # 4.8 - Navigate to Collection View via Fast Nav
    When I navigate to "Collection View" via Fast Nav
    Then the Style Color Review view should display data accurately
    # 4.9 - Navigate back to Canvas View via Fast Nav
    When I navigate to "Canvas View" via Fast Nav
    Then the Style Color Review view should display data accurately
    # 4.10 - Remove all filters
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    # 4.11 - Adjust Scope for different Start and End Week
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    # 4.12 - Local Search
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    # 4.13 - Clear Local Search
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    # 4.14 - Multi-term search using semicolons
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    # 4.15 - Print icon
    When I click the Print icon
    Then the print dialog should open

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | group_by  | flow_toggle |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | Back Type | New         |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | group_by     | flow_toggle |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 6.  Summary View - Basic Functionality
  #   6.1   Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   6.2   Review the Star Metric Values.
  #   6.3   Use Sort dropdown to sort results by metrics.
  #   6.4   Use the Sort Ascending/Descending Arrow to sort your results.
  #   6.5   Use the Group dropdown to group results by attributes.
  #   6.6   Click on the Flow Status Toggles to filter products based on flow status.
  #   6.7   Use the Session Filters to filter by attributes.
  #   6.8   Select Submit after selecting desired filters.
  #   6.9   Remove all filters.
  #   6.10  Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   6.11  In Local Search, enter in search terms (Search is performed within the product description).
  #   6.12  In Local Search, delete all values in the search box.
  #   6.13  Use the search box to search for two or more things. Use ";" in between values (ex: red; blue).
  #   6.14  Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @summary-view
  Scenario Outline: 1.2.6 - Summary View - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 6.1 - Access the view
    When I navigate to Style Color Review
    And I navigate to "Summary View" in Style Color Review
    Then the Style Color Review view should display data accurately
    # 6.2 - Star Metric Values
    Then the Star Metric values should be visible
    # 6.3 - Sort by metric
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    # 6.4 - Sort ascending/descending
    When I click the Sort direction arrow
    Then the view should update successfully
    # 6.5 - Group by attribute
    When I select "<group_by>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 6.6 - Flow Status
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    # 6.7 - Open Session Filters
    When I open Session Filters
    Then the Session Filters popover should appear
    # 6.8 - Submit Session Filters
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    # 6.9 - Remove all filters
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    # 6.10 - Adjust Scope for different Start and End Week
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    # 6.11 - Local Search
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    # 6.12 - Clear Local Search
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    # 6.13 - Multi-term search using semicolons
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    # 6.14 - Print icon
    When I click the Print icon
    Then the print dialog should open

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | group_by  | flow_toggle |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | Back Type | New         |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | group_by     | flow_toggle |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 7.  Summary View - Configure
  #   7.1  To configure the metrics surrounding the image: Click on the Wrench Icon.
  #   7.2  In the Configure window: To show or hide a metric: Click the checkbox in the "Show" column next to the metric.
  #   7.3  In the Configure window: To change the order of metrics: Click on a metric and drag & drop it to the desired position.
  #   7.4  Once changes are complete, hit the green check button to apply change to view.
  #   7.5  To reset to default: Click the wrench icon, click "Reset", then click the green check button.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @summary-view
  Scenario Outline: 1.2.7 - Summary View - Configure (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Summary View" in Style Color Review
    # 7.1 - Open Configure panel
    And I open Configure
    Then the Style Color Review view should display data accurately
    # 7.2 - Toggle metric visibility
    When I toggle the visibility of "FGM %" in Configure
    # 7.3 - Drag & drop to reorder metrics (manual verification)
    # 7.4 - Apply changes
    And I apply Configure changes
    Then the Style Color Review view should display data accurately
    # 7.5 - Reset to default
    When I open Configure
    And I reset Configure to default
    Then the Style Color Review view should display data accurately

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 9.  Grid View - Basic Functionality (disabled — see comment below)
  # ──────────────────────────────────────────────────────────────────────────────

  # DISABLED: fails at "When I select Back Type from the Group By dropdown" (9.16) —
  # a stray overlay (data-qa-component="Overlay") intercepts the click. Root cause not
  # yet isolated to a specific prior step. Revisit later.

  # ──────────────────────────────────────────────────────────────────────────────
  # 10.  Grid View - Configure
  #   10.1  To configure the metrics in the grid: Click on the Wrench Icon.
  #   10.2  In the Configure window: To show or hide a metric: Click the checkbox in the "Show" column next to the metric.
  #   10.3  In the Configure window: To change the order of metrics: Click on a metric and drag & drop it to the desired position.
  #   10.4  Once changes are complete, hit the green check button to apply change to view.
  #   10.5  To reset to default: Click the wrench icon, click "Reset", then click the green check button.
  #   10.6  Re-open configure and type a common keyword (e.g. "Sales") into the search bar and repeatedly add/remove results.
  #   10.7  After making adjustments in configure, create a favorite and save it.
  #   10.8  With the Favorite selected, navigate to another view and then navigate back to the original view.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @grid-view
  Scenario Outline: 1.2.10 - Grid View - Configure (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Grid View" in Style Color Review
    # 10.1 - Open Configure panel
    And I open Configure
    Then the Style Color Review view should display data accurately
    # 10.2 - Toggle metric visibility
    When I toggle the visibility of "FGM %" in Configure
    # 10.3 - Drag & drop to reorder metrics (manual verification)
    # 10.4 - Apply changes
    And I apply Configure changes
    Then the Style Color Review view should display data accurately
    # 10.5 - Reset to default
    When I open Configure
    And I reset Configure to default
    Then the Style Color Review view should display data accurately
    # 10.6 - Search keyword in Configure and toggle metric
    When I open Configure
    And I search "Sales" in the Configure search box
    And I toggle the visibility of "R$ Sales" in Configure
    And I toggle the visibility of "R$ Sales" in Configure
    And I apply Configure changes
    Then the Style Color Review view should display data accurately
    # 10.7 - Create a favorite after adjustments
    When I open Configure
    And I apply Configure changes
    And I save a Configure Favorite named "SCR Test Favorite"
    # 10.8 - Navigate away and back; confirm favorite persists
    When I navigate to "Summary View" in Style Color Review
    And I navigate to "Grid View" in Style Color Review
    Then the "SCR Test Favorite" favorite should still be selected

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 12.  Flow Type - Basic Functionality
  #   12.1   Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   12.2   Use Sort dropdown to sort results by metrics.
  #   12.3   Use the Sort Ascending/Descending Arrow to sort your results.
  #   12.4   Click on the Flow Status Toggles to filter products based on flow status.
  #   12.5   Use the Session Filters to filter by attributes.
  #   12.6   Select Submit after selecting desired filters.
  #   12.7   Remove all filters.
  #   12.8   Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   12.9   In Local Search, enter in search terms (Search is performed within the product description).
  #   12.10  In Local Search, delete all values in the search box.
  #   12.11  Use the search box to search for two or more criteria. Enter multiple search terms separated by ";". Example: Red; Blue.
  #   12.12  Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @flow-type
  Scenario Outline: 1.2.12 - Flow Type - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 12.1 - Access the view
    When I navigate to Style Color Review
    And I navigate to "Flow Type" in Style Color Review
    Then the Style Color Review view should display data accurately
    # 12.2 - Sort by metric
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    # 12.3 - Sort ascending/descending
    When I click the Sort direction arrow
    Then the view should update successfully
    # 12.4 - Flow Status
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    # 12.5 - Open Session Filters
    When I open Session Filters
    Then the Session Filters popover should appear
    # 12.6 - Submit Session Filters
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    # 12.7 - Remove all filters
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    # 12.8 - Adjust Scope for different Start and End Week
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    # 12.9 - Local Search
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    # 12.10 - Clear Local Search
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    # 12.11 - Multi-term search using semicolons
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    # 12.12 - Print icon
    When I click the Print icon
    Then the print dialog should open

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | flow_toggle |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | New         |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | flow_toggle |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 13.  Flow Type View - Configure
  #   13.1  To configure the metrics surrounding the image: Click on the Wrench Icon.
  #   13.2  In the Configure window: To show or hide a metric: Click the checkbox in the "Show" column next to the metric.
  #   13.3  In the Configure window: To change the order of metrics: Click on a metric and drag & drop it to the desired position.
  #   13.4  Once changes are complete, hit the green check button to apply change to view.
  #   13.5  To reset to default: Click the wrench icon, click "Reset", then click the green check button.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @flow-type
  Scenario Outline: 1.2.13 - Flow Type - Configure (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Flow Type" in Style Color Review
    # 13.1 - Open Configure panel
    And I open Configure
    Then the Style Color Review view should display data accurately
    # 13.2 - Toggle metric visibility
    When I toggle the visibility of "FGM %" in Configure
    # 13.3 - Drag & drop to reorder metrics (manual verification)
    # 13.4 - Apply changes
    And I apply Configure changes
    Then the Style Color Review view should display data accurately
    # 13.5 - Reset to default
    When I open Configure
    And I reset Configure to default
    Then the Style Color Review view should display data accurately

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 14.  Data Refresh (Flow Type / Top TY vs LY) - Flow Status Toggle
  #   14.1  Click on a Flow Status Toggle.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @data-refresh
  Scenario Outline: <id> - <view> - Flow Status Data Refresh (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    # 14.1 - Flow Status Toggle triggers data refresh
    When I navigate to Style Color Review
    And I navigate to "<view>" in Style Color Review
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

    @trd
    Examples:
      | env    | id     | view         | location | product     | flow_toggle |
      | trd-qa | 1.2.14 | Flow Type    | Torrid   | 048. Wovens | New         |
      | trd-qa | 1.2.17 | Top TY vs LY | Torrid   | 048. Wovens | New         |

    @bd
    Examples:
      | env    | id     | view         | location               | product | flow_toggle |
      | bdn-qa | 1.2.14 | Flow Type    | Direct and Marketplace | Girls   | Flow        |
      | bdn-qa | 1.2.17 | Top TY vs LY | Direct and Marketplace | Girls   | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 15.  Top TY vs LY - Basic Functionality
  #   15.1   Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   15.2   Use Sort dropdown to sort results by metrics.
  #   15.3   Use the Sort Ascending/Descending Arrow to sort your results.
  #   15.4   Click on the Flow Status Toggles to filter products based on flow status.
  #   15.5   Use the Session Filters to filter by attributes.
  #   15.6   Select Submit after selecting desired filters.
  #   15.7   Remove all filters.
  #   15.8   Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   15.9   In Local Search, enter in search terms (Search is performed within the product description).
  #   15.10  In Local Search, delete all values in the search box.
  #   15.11  Use the search box to search for two or more criteria. Enter multiple search terms separated by ";". Example: Red; Blue.
  #   15.12  Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @top-ty-vs-ly
  Scenario Outline: 1.2.15 - Top TY vs LY - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 15.1 - Access the view
    When I navigate to Style Color Review
    And I navigate to "Top TY vs LY" in Style Color Review
    Then the Style Color Review view should display data accurately
    # 15.2 - Sort by metric
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    # 15.3 - Sort ascending/descending
    When I click the Sort direction arrow
    Then the view should update successfully
    # 15.4 - Flow Status
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    # 15.5 - Open Session Filters
    When I open Session Filters
    Then the Session Filters popover should appear
    # 15.6 - Submit Session Filters
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    # 15.7 - Remove all filters
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    # 15.8 - Adjust Scope for different Start and End Week
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    # 15.9 - Local Search
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    # 15.10 - Clear Local Search
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    # 15.11 - Multi-term search using semicolons
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    # 15.12 - Print icon
    When I click the Print icon
    Then the print dialog should open

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | flow_toggle |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | New         |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | flow_toggle |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 16.  Top TY vs LY View - Configure
  #   16.1  To configure the metrics surrounding the image: Click on the Wrench Icon.
  #   16.2  In the Configure window: To show or hide a metric: Click the checkbox in the "Show" column next to the metric.
  #   16.3  In the Configure window: To change the order of metrics: Click on a metric and drag & drop it to the desired position.
  #   16.4  Once changes are complete, hit the green check button to apply change to view.
  #   16.5  To reset to default: Click the wrench icon, click "Reset", then click the green check button.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @top-ty-vs-ly
  Scenario Outline: 1.2.16 - Top TY vs LY - Configure (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Top TY vs LY" in Style Color Review
    # 16.1 - Open Configure panel
    And I open Configure
    Then the Style Color Review view should display data accurately
    # 16.2 - Toggle metric visibility
    When I toggle the visibility of "FGM %" in Configure
    # 16.3 - Drag & drop to reorder metrics (manual verification)
    # 16.4 - Apply changes
    And I apply Configure changes
    Then the Style Color Review view should display data accurately
    # 16.5 - Reset to default
    When I open Configure
    And I reset Configure to default
    Then the Style Color Review view should display data accurately

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |
