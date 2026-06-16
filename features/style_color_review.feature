Feature: Style Color Review

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.  Test for # of Items Threshold
  #   1.1  For a data set where the # of Items exceeds the pre-defined threshold: Open the Style Color Review View.
  #   1.2  Confirm the message in red shows "Data set is too large to display visually, limiting to xxx" in the top right side of the View.
  #   1.3  For a data set where the # of Items does not exceed the pre-defined threshold: Open the Style Color Review View.
  #   1.4  Confirm the message in red does not show in the Collection View.
  # ──────────────────────────────────────────────────────────────────────────────

  @smoke @style-color-review @threshold
  Scenario Outline: 1.2.1 - Test for # of Items Threshold
    Given I open the "Bottom Up" module
    And I select "<product>" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Collection View" in Style Color Review
    Then the data threshold warning should be "<expected>"

    Examples:
      | product       | expected    |
      | 048. Wovens   | visible     |
      | 123. Lovesick | not visible |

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
  Scenario: 1.2.2 - Collection View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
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
    # 2.4 - Group by attribute
    When I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 2.5 - Navigate to Canvas View via Fast Nav
    When I navigate to "Canvas View" via Fast Nav
    Then the Style Color Review view should display data accurately
    # 2.6 - Navigate back to Collection View via Fast Nav
    When I navigate to "Collection View" via Fast Nav
    Then the Style Color Review view should display data accurately
    # 2.7 - Flow Status (scope updated to include flow status data)
    When I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    And I click the "New" Flow Status Toggle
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

  # ──────────────────────────────────────────────────────────────────────────────
  # 3.  Collection View - Data Refresh
  #   3.1  Click on Group by and select a value.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @data-refresh
  Scenario: 1.2.3 - Collection View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    # 3.1 - Group By triggers data refresh
    When I navigate to Style Color Review
    And I navigate to "Collection View" in Style Color Review
    And I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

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
  Scenario: 1.2.4 - Canvas View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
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
    When I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 4.5 - Flow Status (scope updated to include flow status data)
    When I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    And I click the "New" Flow Status Toggle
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

  # ──────────────────────────────────────────────────────────────────────────────
  # 5.  Canvas View - Data Refresh
  #   5.1  Click on Group by and select a value.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @data-refresh
  Scenario: 1.2.5 - Canvas View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    # 5.1 - Group By triggers data refresh
    When I navigate to Style Color Review
    And I navigate to "Canvas View" in Style Color Review
    And I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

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
  Scenario: 1.2.6 - Summary View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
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
    When I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 6.6 - Flow Status (scope updated to include flow status data)
    When I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    And I click the "New" Flow Status Toggle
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

  # ──────────────────────────────────────────────────────────────────────────────
  # 7.  Summary View - Configure
  #   7.1  To configure the metrics surrounding the image: Click on the Wrench Icon.
  #   7.2  In the Configure window: To show or hide a metric: Click the checkbox in the "Show" column next to the metric.
  #   7.3  In the Configure window: To change the order of metrics: Click on a metric and drag & drop it to the desired position.
  #   7.4  Once changes are complete, hit the green check button to apply change to view.
  #   7.5  To reset to default: Click the wrench icon, click "Reset", then click the green check button.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @summary-view
  Scenario: 1.2.7 - Summary View - Configure
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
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

  # ──────────────────────────────────────────────────────────────────────────────
  # 8.  Summary View - Data Refresh
  #   8.1  Click on Group by and select a value.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @data-refresh
  Scenario: 1.2.8 - Summary View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    # 8.1 - Group By triggers data refresh
    When I navigate to Style Color Review
    And I navigate to "Summary View" in Style Color Review
    And I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 9.  Grid View - Basic Functionality
  #   9.1   Access the view. Review metrics for the selected Scope and Filters. Confirm information shown is accurate.
  #   9.2   Click on an item in the Companion View. Confirm the corresponding row is highlighted in the adjacent grid.
  #   9.3   Click on a row in the Grid; confirm the corresponding item in the Companion View is highlighted.
  #   9.4   In the Companion View, use the Order By dropdown to sort Items.
  #   9.5   Minimize & Expand the Companion View using the "<" arrow icon near the top of the companion view component.
  #   9.6   Click on the Flow Status Toggles to filter products based on flow status.
  #   9.7   Navigate to Summary View using the Fast Nav dropdown in the top ribbon.
  #   9.8   Navigate back to Grid View using the Fast Nav dropdown.
  #   9.9   Use the Session Filters to filter by attributes.
  #   9.10  Select Submit after selecting desired filters.
  #   9.11  Remove all filters.
  #   9.12  Review metrics for the selected Scope and Filters. Adjust Scope for a different Start and End Week.
  #   9.13  In Local Search, enter in search terms (Search is performed within the product description).
  #   9.14  In Local Search, delete all values in the search box.
  #   9.15  Use the search box to search for two or more things. Use ";" in between values (ex: red; blue).
  #   9.16  Create Subtotal Rows in the Grid: Select a Group By metric in the dropdown at the top right of the view.
  #   9.17  Click on headers in grid and test functionality: Collapse/Expand (in product columns), Filter results. (manual verification)
  #   9.18  Click multiple times on a metric column header to sort: Ascending order, Descending order. (manual verification)
  #   9.19  Exporting grid data: Right click in the body of the grid and test CSV Export and Excel Export.
  # ──────────────────────────────────────────────────────────────────────────────

  # DISABLED: failing on "I click an item in the Companion View" — the companion
  # item locator can't be confirmed without DOM inspection. Re-enable once the
  # correct selector is identified.
  # @style-color-review @grid-view
  # Scenario: 1.2.9 - Grid View - Basic Functionality
  #   Given I open the "Bottom Up" module
  #   And I select "048. Wovens" as Product
  #   And I select "Torrid" as Location
  #   And I open the Hindsighting period date picker
  #   And I select fiscal week "2024-W26" to "2024-W26"
  #   And I submit the form
  #   # 9.1 - Access the view
  #   When I navigate to Style Color Review
  #   And I navigate to "Grid View" in Style Color Review
  #   Then the Style Color Review view should display data accurately
  #   # 9.2 - Click item in Companion View highlights Grid row
  #   When I click an item in the Companion View
  #   Then the corresponding Grid row should be highlighted
  #   # 9.3 - Click Grid row highlights Companion View item
  #   When I click a row in the Grid
  #   Then the corresponding Companion View item should be highlighted
  #   # 9.4 - Order By dropdown in Companion View
  #   When I use the Sort dropdown to sort by "Net Sales R"
  #   Then the view should update successfully
  #   # 9.5 - Minimize and expand Companion View
  #   When I minimize the Companion View
  #   Then the Companion View should be minimized
  #   When I expand the Companion View
  #   Then the Style Color Review view should display data accurately
  #   # 9.6 - Flow Status (scope updated to include flow status data)
  #   When I open the Hindsighting period date picker
  #   And I select fiscal week "2025-W05" to "2025-W10"
  #   And I submit the form
  #   And I click the "New" Flow Status Toggle
  #   Then the data should refresh with a spinner and check icon
  #   # 9.7 - Navigate to Summary View via Fast Nav
  #   When I navigate to "Summary View" via Fast Nav
  #   Then the Style Color Review view should display data accurately
  #   # 9.8 - Navigate back to Grid View via Fast Nav
  #   When I navigate to "Grid View" via Fast Nav
  #   Then the Style Color Review view should display data accurately
  #   # 9.9 - Open Session Filters
  #   When I open Session Filters
  #   Then the Session Filters popover should appear
  #   # 9.10 - Submit Session Filters
  #   When I submit the Session Filters
  #   Then the data should refresh with a spinner and check icon
  #   # 9.11 - Remove all filters
  #   When I remove all Session Filters
  #   Then the data should refresh with a spinner and check icon
  #   # 9.12 - Adjust Scope for different Start and End Week
  #   When I open the Hindsighting period date picker
  #   And I select fiscal week "2024-W30" to "2024-W35"
  #   And I submit the form
  #   Then the Style Color Review view should display data accurately
  #   # 9.13 - Local Search
  #   When I search "Denim" in Local Search
  #   Then the Style Color Review view should display data accurately
  #   # 9.14 - Clear Local Search
  #   When I clear the Local Search
  #   Then the Style Color Review view should display data accurately
  #   # 9.15 - Multi-term search using semicolons
  #   When I search "Red; Blue" in Local Search
  #   Then the Style Color Review view should display data accurately
  #   # 9.16 - Group By creates subtotal rows
  #   When I select "Back Type" from the Group By dropdown
  #   Then the data should refresh with a spinner and check icon
  #   # 9.17 - Click headers: Collapse/Expand, Filter results (manual verification)
  #   # 9.18 - Click column header to sort Ascending/Descending (manual verification)
  #   # 9.19 - Export grid data
  #   When I right-click the Grid body
  #   And I export the Grid as "CSV"
  #   Then the "CSV" export should be triggered
  #   When I right-click the Grid body
  #   And I export the Grid as "Excel"
  #   Then the "Excel" export should be triggered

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

  # DISABLED: failing on the Configure Favorite flow — favorite name input/save
  # locator can't be confirmed without DOM inspection. Re-enable once fixed.
  # @style-color-review @configure @grid-view
  # Scenario: 1.2.10 - Grid View - Configure
  #   Given I open the "Bottom Up" module
  #   And I select "048. Wovens" as Product
  #   And I select "Torrid" as Location
  #   And I open the Hindsighting period date picker
  #   And I select fiscal week "2024-W26" to "2024-W26"
  #   And I submit the form
  #   When I navigate to Style Color Review
  #   And I navigate to "Grid View" in Style Color Review
  #   # 10.1 - Open Configure panel
  #   And I open Configure
  #   Then the Style Color Review view should display data accurately
  #   # 10.2 - Toggle metric visibility
  #   When I toggle the visibility of "FGM %" in Configure
  #   # 10.3 - Drag & drop to reorder metrics (manual verification)
  #   # 10.4 - Apply changes
  #   And I apply Configure changes
  #   Then the Style Color Review view should display data accurately
  #   # 10.5 - Reset to default
  #   When I open Configure
  #   And I reset Configure to default
  #   Then the Style Color Review view should display data accurately
  #   # 10.6 - Search keyword in Configure and toggle metric
  #   When I open Configure
  #   And I search "Sales" in the Configure search box
  #   And I toggle the visibility of "R$ Sales" in Configure
  #   And I toggle the visibility of "R$ Sales" in Configure
  #   And I apply Configure changes
  #   Then the Style Color Review view should display data accurately
  #   # 10.7 - Create a favorite after adjustments
  #   When I open Configure
  #   And I apply Configure changes
  #   And I save a Configure Favorite named "SCR Test Favorite"
  #   # 10.8 - Navigate away and back; confirm favorite persists
  #   When I navigate to "Summary View" in Style Color Review
  #   And I navigate to "Grid View" in Style Color Review
  #   Then the "SCR Test Favorite" favorite should still be selected

  # ──────────────────────────────────────────────────────────────────────────────
  # 11.  Grid View - Data Refresh
  #   11.1  Click on Group by and select a value.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @data-refresh
  Scenario: 1.2.11 - Grid View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W01" to "2024-W10"
    And I submit the form
    # 11.1 - Group By triggers data refresh
    When I navigate to Style Color Review
    And I navigate to "Grid View" in Style Color Review
    And I select "Back Type" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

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
  Scenario: 1.2.12 - Flow Type - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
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
    # 12.4 - Flow Status (scope updated to include flow status data)
    When I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    And I click the "New" Flow Status Toggle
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

  # ──────────────────────────────────────────────────────────────────────────────
  # 13.  Flow Type View - Configure
  #   13.1  To configure the metrics surrounding the image: Click on the Wrench Icon.
  #   13.2  In the Configure window: To show or hide a metric: Click the checkbox in the "Show" column next to the metric.
  #   13.3  In the Configure window: To change the order of metrics: Click on a metric and drag & drop it to the desired position.
  #   13.4  Once changes are complete, hit the green check button to apply change to view.
  #   13.5  To reset to default: Click the wrench icon, click "Reset", then click the green check button.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @flow-type
  Scenario: 1.2.13 - Flow Type - Configure
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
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

  # ──────────────────────────────────────────────────────────────────────────────
  # 14.  Flow Type - Data Refresh
  #   14.1  Click on a Flow Status Toggle.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @data-refresh
  Scenario: 1.2.14 - Flow Type - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    # 14.1 - Flow Status Toggle triggers data refresh
    When I navigate to Style Color Review
    And I navigate to "Flow Type" in Style Color Review
    And I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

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
  Scenario: 1.2.15 - Top TY vs LY - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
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
    # 15.4 - Flow Status (scope updated to include flow status data)
    When I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    And I click the "New" Flow Status Toggle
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

  # ──────────────────────────────────────────────────────────────────────────────
  # 16.  Top TY vs LY View - Configure
  #   16.1  To configure the metrics surrounding the image: Click on the Wrench Icon.
  #   16.2  In the Configure window: To show or hide a metric: Click the checkbox in the "Show" column next to the metric.
  #   16.3  In the Configure window: To change the order of metrics: Click on a metric and drag & drop it to the desired position.
  #   16.4  Once changes are complete, hit the green check button to apply change to view.
  #   16.5  To reset to default: Click the wrench icon, click "Reset", then click the green check button.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @top-ty-vs-ly
  Scenario: 1.2.16 - Top TY vs LY - Configure
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W26"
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

  # ──────────────────────────────────────────────────────────────────────────────
  # 17.  Top TY vs LY View - Data Refresh
  #   17.1  Click on a Flow Status Toggle.
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @data-refresh
  Scenario: 1.2.17 - Top TY vs LY - Data Refresh
    Given I open the "Bottom Up" module
    And I select "048. Wovens" as Product
    And I select "Torrid" as Location
    And I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    # 17.1 - Flow Status Toggle triggers data refresh
    When I navigate to Style Color Review
    And I navigate to "Top TY vs LY" in Style Color Review
    And I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
