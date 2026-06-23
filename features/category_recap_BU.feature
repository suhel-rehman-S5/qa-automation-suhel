Feature: Category Recap

  # ──────────────────────────────────────────────────────────────────────────────
  # Environment mapping:
  #   trd-qa  →  location = "Torrid",                  product = "048. Wovens"
  #   bdn-qa  →  location = "Direct and Marketplace",  product = "Girls"
  # ──────────────────────────────────────────────────────────────────────────────

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.1  Category Summary - Basic Functionality
  #   1   Access the view. Confirm information shown is accurate.
  #   2   Change the rows via the Group By dropdown.
  #   3   Review New, Flow, Living on Floor Metrics.
  #   4   Navigate to Product Mix via Fast Nav.
  #   5   Navigate back to Category Summary via Fast Nav.
  #   6   Open Session Filters.
  #   7   Submit Session Filters.
  #   8   Remove all filters.
  #   9   Adjust Scope for a different Start and End Week.
  #   11  Right-click in grid and export.
  #   12  Local Search: enter search terms.
  #   13  Local Search: clear field.
  #   14  Local Search: search for two terms with ";".
  #   15  Print icon.
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @category-summary
  Scenario Outline: 1.4.1 - Category Summary - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 1 - Access the view
    When I navigate to Category Recap
    And I navigate to "Category Summary" in Category Recap
    Then the Category Recap view should display data accurately
    # 2 - Group By
    When I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 3 - Metrics visible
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
    # 9 - Adjust Scope
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Category Recap view should display data accurately
    # 11 - Export grid
    When I right-click the Category Recap Grid body
    And I export the Category Recap Grid as "CSV"
    Then the Category Recap "CSV" export should be triggered
    When I right-click the Category Recap Grid body
    And I export the Category Recap Grid as "Excel"
    Then the Category Recap "Excel" export should be triggered
    # 12 - Local Search
    When I search "<search1>" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    # 13 - Clear Local Search
    When I clear the Category Recap Local Search
    Then the Category Recap view should display data accurately
    # 14 - Multi-term search
    When I search "<search2>" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    # 15 - Print
    When I click the Category Recap Print icon

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | midStart | midEnd   | search1 | search2         |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | Denim   | Dresses; Skirts |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | midStart | midEnd   | search1 | search2         |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | Denim   | Dresses; Skirts |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.2 / 1.4.7  Category Summary / Productivity - Configure
  #   1  Click the Wrench Icon.
  #   2  Show or hide a metric.
  #   4  Apply changes.
  #   5  Reset to default and apply.
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @configure
  Scenario Outline: <id> - <view> - Configure (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "<view>" in Category Recap
    And I open Category Recap Configure
    Then the Category Recap view should display data accurately
    # 2 - Toggle metric visibility
    When I toggle the visibility of "<metric>" in Category Recap Configure
    # 4 - Apply changes
    And I apply Category Recap Configure changes
    Then the Category Recap view should display data accurately
    # 5 - Reset to default
    When I open Category Recap Configure
    And I reset Category Recap Configure to default
    Then the Category Recap view should display data accurately

    @trd
    Examples:
      | id    | view             | env    | location | product     | startWeek | endWeek  | metric     |
      | 1.4.2 | Category Summary | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | Unit Sales |
      | 1.4.7 | Productivity     | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | Unit Sales |

    @bd
    Examples:
      | id    | view             | env    | location               | product | startWeek | endWeek  | metric     |
      | 1.4.2 | Category Summary | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | Unit Sales |
      | 1.4.7 | Productivity     | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | Unit Sales |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.3 / 1.4.5 / 1.4.8  Category Summary / Product Mix / Productivity - Data Refresh
  #   1  Click on Group By and select a value.
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @data-refresh
  Scenario Outline: <id> - <view> - Data Refresh (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "<view>" in Category Recap
    And I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

    @trd
    Examples:
      | id    | view             | env    | location | product     | startWeek | endWeek  |
      | 1.4.3 | Category Summary | trd-qa | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 |
      | 1.4.5 | Product Mix      | trd-qa | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 |
      | 1.4.8 | Productivity     | trd-qa | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 |

    @bd
    Examples:
      | id    | view             | env    | location               | product | startWeek | endWeek  |
      | 1.4.3 | Category Summary | bdn-qa | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 |
      | 1.4.5 | Product Mix      | bdn-qa | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 |
      | 1.4.8 | Productivity     | bdn-qa | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.4  Product Mix - Basic Functionality
  #   1   Access the view. Confirm information shown is accurate.
  #   2   Select the Group By.
  #   3   Review New, Flow, Living on Floor Metrics.
  #   4   Open Session Filters.
  #   5   Submit Session Filters.
  #   6   Remove all filters.
  #   7   Adjust Scope.
  #   8   Print icon.
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @product-mix
  Scenario Outline: 1.4.4 - Product Mix - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 1 - Access the view
    When I navigate to Category Recap
    And I navigate to "Product Mix" in Category Recap
    Then the Category Recap view should display data accurately
    # 2 - Group By
    When I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 3 - Metrics visible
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
    # 7 - Adjust Scope
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Category Recap view should display data accurately
    # 8 - Print
    When I click the Category Recap Print icon

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | midStart | midEnd   |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | midStart | midEnd   |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.6  Productivity - Basic Functionality
  #   1   Access the view. Confirm information shown is accurate.
  #   2   Select the Group By.
  #   3   Toggle legend items in the graph.
  #   4   Click thumbnails.
  #   5   Sort dropdown.
  #   6   Sort direction arrow.
  #   7   Flow Status Toggle.
  #   8   Open Session Filters.
  #   9   Submit Session Filters.
  #   10  Remove all filters.
  #   11  Adjust Scope.
  #   12  Local Search.
  #   13  Navigate to Category Summary via Fast Nav.
  #   14  Navigate back to Productivity via Fast Nav.
  #   15  Clear Local Search.
  #   16  Multi-term search.
  #   17  Print icon.
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @productivity
  Scenario Outline: 1.4.6 - Productivity - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 1 - Access the view
    When I navigate to Category Recap
    And I navigate to "Productivity" in Category Recap
    Then the Category Recap view should display data accurately
    # 2 - Group By
    When I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    # 3 - Toggle legend item
    When I toggle the "<legend_item>" legend item in the Productivity graph
    Then the Category Recap view should display data accurately
    # 4 - Click a thumbnail
    When I click a thumbnail in the Productivity view
    Then the Category Recap view should display data accurately
    # 5 - Sort by metric
    When I use the Sort dropdown to sort by a metric in Category Recap
    Then the Category Recap view should display data accurately
    # 6 - Sort direction arrow
    When I click the Sort Direction arrow in Category Recap
    Then the Category Recap view should display data accurately
    # 7 - Flow Status Toggle
    And I click the "<flow_toggle>" Flow Status Toggle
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
    # 11 - Adjust Scope
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Category Recap view should display data accurately
    # 12 - Local Search
    When I search "<search1>" in Category Recap Local Search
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
    # 16 - Multi-term search
    When I search "<search2>" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    # 17 - Print
    When I click the Category Recap Print icon

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | midStart | midEnd   | legend_item | flow_toggle | search1 | search2         |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | # CCs       | New         | Denim   | Dresses; Skirts |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | midStart | midEnd   | legend_item | flow_toggle | search1 | search2         |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | # CCs       | Flow        | Denim   | Dresses; Skirts |
