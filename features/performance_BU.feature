Feature: Performance

  # ──────────────────────────────────────────────────────────────────────────────
  # Environment mapping:
  #   trd-qa  →  location = "Torrid",                  product = "048. Wovens"
  #   bdn-qa  →  location = "Direct and Marketplace",  product = "Girls"
  # ──────────────────────────────────────────────────────────────────────────────

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.1  Pareto Summary - Basic Functionality
  #   1   Access the view. Review metrics for the selected Scope and Filters.
  #   2   Click on the Flow Status Toggles to filter products based on flow status.
  #   3   Navigate to Pareto Details using the Fast Nav dropdown in the top ribbon.
  #   4   Navigate back to Pareto Summary using the Fast Nav dropdown.
  #   5   Use the Session Filters to filter by attributes.
  #   6   Select Submit after selecting desired filters.
  #   7   Remove all filters.
  #   8   Adjust Scope for a different Start and End Week.
  #   9   Select Print Icon to print view.
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-summary
  Scenario Outline: 1.5.1 - Pareto Summary - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 1 - Access the view
    When I navigate to Performance
    And I navigate to "Pareto Summary" in Performance
    Then the Performance view should display data accurately
    # 2 - Flow Status Toggle
    When I click the "<flow_toggle>" Flow Status Toggle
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
    # 8 - Adjust Scope
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Performance view should display data accurately
    # 9 - Print icon
    When I click the Performance Print icon

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | midStart | midEnd   | flow_toggle |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | New         |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | midStart | midEnd   | flow_toggle |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.2  Pareto Summary - Data Refresh
  #   1  Click on a Flow Status Toggle.
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-summary @data-refresh
  Scenario Outline: 1.5.2 - Pareto Summary - Data Refresh (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Summary" in Performance
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | flow_toggle |
      | trd-qa | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 | New         |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | flow_toggle |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.3  Pareto Details - Basic Functionality
  #   1   Access the view. Review metrics.
  #   2   Select a different portion of the hectogram.
  #   3   Toggle a legend item to show/hide it.
  #   4   Review the Macro Summary at the bottom of screen.
  #   5   Navigate / Select a new thumbnail.
  #   6   Use the Session Filters.
  #   7   Select Submit after selecting desired filters.
  #   8   Remove all filters.
  #   9   Configure: select a different category or attribute.
  #   10  Sort dropdown.
  #   11  Sort Ascending/Descending Arrow.
  #   12  Review New, Flow, Living on Floor Metrics.
  #   13  Local Search: enter search terms.
  #   14  Local Search: clear field.
  #   15  Local Search: search for two terms with ";".
  #   16  Select the Store Group button.
  #   17  Close the Store Group view.
  #   18  Adjust Scope for a different Start and End Week.
  #   19  Print icon.
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details
  Scenario Outline: 1.5.3 - Pareto Details - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 1 - Access the view
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    Then the Performance view should display data accurately
    # 2 - Select a different portion of the hectogram
    When I select a different portion of the hectogram
    Then the Performance view should display data accurately
    # 3 - Toggle a legend item
    When I toggle the "<legend_item>" legend item in the Pareto Details graph
    Then the Performance view should display data accurately
    # 4 - Macro Summary (visual check)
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
    # 9 - Configure
    When I open Performance Configure
    And I toggle the visibility of "<metric>" in Performance Configure
    And I apply Performance Configure changes
    Then the Performance view should display data accurately
    # 10 - Sort by metric
    When I use the Sort dropdown to sort by a metric in Performance
    Then the Performance view should display data accurately
    # 11 - Sort ascending/descending
    When I click the Sort Direction arrow in Performance
    Then the Performance view should display data accurately
    # 13 - Local Search
    When I search "<search1>" in Performance Local Search
    Then the Performance view should display data accurately
    # 14 - Clear Local Search
    When I clear the Performance Local Search
    Then the Performance view should display data accurately
    # 15 - Multi-term search
    When I search "<search2>" in Performance Local Search
    Then the Performance view should display data accurately
    # 16 - Open Store Group view
    When I open the Store Group view
    Then the Performance view should display data accurately
    # 17 - Close Store Group view
    When I close the Store Group view
    Then the Performance view should display data accurately
    # 18 - Adjust Scope
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Performance view should display data accurately
    # 19 - Print icon
    When I click the Performance Print icon

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | midStart | midEnd   | legend_item | metric | search1 | search2         |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | R$ Sales    | FGM %  | Denim   | Dresses; Skirts |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | midStart | midEnd   | legend_item | metric | search1 | search2         |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | R$ Sales    | FGM %  | Denim   | Dresses; Skirts |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.4  Pareto Details View - Configure
  #   1  Click on the Wrench Icon.
  #   2  Show or hide a metric.
  #   4  Apply changes.
  #   5  Reset to default and apply.
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details @configure
  Scenario Outline: 1.5.4 - Pareto Details View - Configure (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    And I open Performance Configure
    Then the Performance view should display data accurately
    # 2 - Toggle metric visibility
    When I toggle the visibility of "<metric>" in Performance Configure
    # 4 - Apply changes
    And I apply Performance Configure changes
    Then the Performance view should display data accurately
    # 5 - Reset to default
    When I open Performance Configure
    And I reset Performance Configure to default
    Then the Performance view should display data accurately

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | metric |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | FGM %  |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | metric |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | FGM %  |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.5  Pareto Details View - Data Refresh
  #   1  Click on a Flow Status Toggle.
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details @data-refresh
  Scenario Outline: 1.5.5 - Pareto Details View - Data Refresh (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  | flow_toggle |
      | trd-qa | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 | New         |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  | flow_toggle |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 | Flow        |
