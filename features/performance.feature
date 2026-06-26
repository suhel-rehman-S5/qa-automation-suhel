Feature: Performance

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5  BU - Pareto Summary / Pareto Details
  # ──────────────────────────────────────────────────────────────────────────────

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.1  Pareto Summary - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-summary
  Scenario: 1.5.1 - Pareto Summary - Basic Functionality
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Summary" in Performance
    Then the Performance view should display data accurately
    When I click the Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I navigate to "Pareto Details" via Fast Nav in Performance
    Then the Performance view should display data accurately
    When I navigate to "Pareto Summary" via Fast Nav in Performance
    Then the Performance view should display data accurately
    When I open Performance Session Filters
    Then the Performance Session Filters should appear
    When I submit the Performance Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Performance Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Performance view should display data accurately
    When I click the Performance Print icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.2  Pareto Summary - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-summary @data-refresh
  Scenario Outline: 1.5.2 - Pareto Summary - Data Refresh
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Summary" in Performance
    And I click the Flow Status Toggle
    Then the data should refresh with a spinner and check icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.3  Pareto Details - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details
  Scenario: 1.5.3 - Pareto Details - Basic Functionality
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    Then the Performance view should display data accurately
    When I select a different portion of the hectogram
    Then the Performance view should display data accurately
    When I toggle the "R$ Sales" legend item in the Pareto Details graph
    Then the Performance view should display data accurately
    Then the Performance view should display data accurately
    When I select a different thumbnail in Pareto Details
    Then the Performance view should display data accurately
    When I open Performance Session Filters
    Then the Performance Session Filters should appear
    When I submit the Performance Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Performance Session Filters
    Then the data should refresh with a spinner and check icon
    When I open Performance Configure
    And I toggle the visibility of "FGM %" in Performance Configure
    And I apply Performance Configure changes
    Then the Performance view should display data accurately
    When I use the Sort dropdown to sort by a metric in Performance
    Then the Performance view should display data accurately
    When I click the Sort Direction arrow in Performance
    Then the Performance view should display data accurately
    When I search "Denim" in Performance Local Search
    Then the Performance view should display data accurately
    When I clear the Performance Local Search
    Then the Performance view should display data accurately
    When I search "Dresses; Skirts" in Performance Local Search
    Then the Performance view should display data accurately
    When I open the Store Group view
    Then the Performance view should display data accurately
    When I close the Store Group view
    Then the Performance view should display data accurately
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35 "
    And I submit the form
    Then the Performance view should display data accurately
    When I click the Performance Print icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.4  Pareto Details View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details @configure
  Scenario: 1.5.4 - Pareto Details View - Configure
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    And I open Performance Configure
    Then the Performance view should display data accurately
    When I toggle the visibility of "FGM %" in Performance Configure
    And I apply Performance Configure changes
    Then the Performance view should display data accurately
    When I open Performance Configure
    And I reset Performance Configure to default
    Then the Performance view should display data accurately

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.5  Pareto Details View - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details @data-refresh
  Scenario: 1.5.5 - Pareto Details View - Data Refresh
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    And I click the Flow Status Toggle
    Then the data should refresh with a spinner and check icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.15  TD - Pareto Summary / Pareto Details
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-summary @trd
  Scenario Outline: 1.15.1 - Pareto Summary - Basic Functionality
    Given I open the "Top Down" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Summary" in Performance
    Then the Performance view should display data accurately
    When I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I navigate to "Pareto Details" via Fast Nav in Performance
    Then the Performance view should display data accurately
    When I navigate to "Pareto Summary" via Fast Nav in Performance
    Then the Performance view should display data accurately
    When I open Performance Session Filters
    Then the Performance Session Filters should appear
    When I select "FP,MD" in the "Price Status" Session Filter
    When I submit the Performance Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Performance Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Performance view should display data accurately
    When I click the Performance Print icon

    Examples:
      | env    | startWeek | endWeek  | midStart | midEnd   | flow_toggle |
      | bdn-qa | 2024-W30 | 2024-W36 | 2024-W30 | 2024-W35 | Flow        |
    Examples: BDN
      | location               | product  | startWeek | endWeek  | midStart | midEnd   | flow_toggle |
      | Direct and Marketplace | Menswear | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | Flow        |

    Examples:
      | env    | startWeek | endWeek  | midStart | midEnd   | flow_toggle |
      | trd-qa | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | New         |
    Examples: TRD
      | location | product         | startWeek | endWeek  | midStart | midEnd   | flow_toggle |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | New         |

  @performance @pareto-details @trd
  Scenario Outline: 1.15.2 - Pareto Details - Basic Functionality
    Given I open the "Top Down" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    Then the Performance view should display data accurately
    When I select a different portion of the hectogram
    Then the Performance view should display data accurately
    When I toggle the "<legend_item>" legend item in the Pareto Details graph
    Then the Performance view should display data accurately
    Then the Performance view should display data accurately
    When I select a different thumbnail in Pareto Details
    Then the Performance view should display data accurately
    When I open Performance Session Filters
    Then the Performance Session Filters should appear
    When I select "FP,MD" in the "Price Status" Session Filter
    When I submit the Performance Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Performance Session Filters
    Then the data should refresh with a spinner and check icon
    When I open Performance Configure
    And I toggle the visibility of "<metric>" in Performance Configure
    And I apply Performance Configure changes
    Then the Performance view should display data accurately
    When I use the Sort dropdown to sort by a metric in Performance
    Then the Performance view should display data accurately
    When I click the Sort Direction arrow in Performance
    Then the Performance view should display data accurately
    When I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I search "<search1>" in Performance Local Search
    Then the Performance view should display data accurately
    When I clear the Performance Local Search
    Then the Performance view should display data accurately
    When I search "<search2>" in Performance Local Search
    Then the Performance view should display data accurately
    When I open the Store Group view
    Then the Performance view should display data accurately
    When I close the Store Group view
    Then the Performance view should display data accurately
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Performance view should display data accurately
    When I click the Performance Print icon

    Examples: BDN
      | location               | product  | startWeek | endWeek  | midStart | midEnd   | legend_item | metric | flow_toggle | search1 | search2         |
      | Direct and Marketplace | Menswear | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | R$ Sales    | FGM %  | Flow        | Denim   | Dresses; Skirts |

    Examples: TRD
      | location | product         | startWeek | endWeek  | midStart | midEnd   | legend_item | metric | flow_toggle | search1 | search2         |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | R$ Sales    | FGM %  | New         | Denim   | Dresses; Skirts |

  @performance @pareto-details @configure @trd
  Scenario Outline: 1.15.3 - Pareto Details View - Configure
    Given I open the "Top Down" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Performance
    And I navigate to "Pareto Details" in Performance
    And I open Performance Configure
    Then the Performance view should display data accurately
    When I uncheck a metric in Performance Configure
    And I apply Performance Configure changes
    Then the Performance view should display data accurately
    When I open Performance Configure
    And I reset Performance Configure to default
    Then the Performance view should display data accurately

    Examples: BDN
      | location               | product  | startWeek | endWeek  |
      | Direct and Marketplace | Menswear | 2024-W30  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 |
