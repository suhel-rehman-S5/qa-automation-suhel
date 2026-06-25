Feature: Performance

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.1  Pareto Summary - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-summary
  Scenario Outline: 1.5.1 - Pareto Summary - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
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
    When I submit the Performance Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Performance Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Performance view should display data accurately
    When I click the Performance Print icon

    Examples: TRD
      | location | product     | startWeek | endWeek  | midStart | midEnd   | flow_toggle |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | New         |

    
    Examples: BDN
      | location               | product | startWeek | endWeek  | midStart | midEnd   | flow_toggle |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.2  Pareto Summary - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-summary @data-refresh
  Scenario Outline: 1.5.2 - Pareto Summary - Data Refresh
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

    Examples: TRD
      | location | product     | startWeek | endWeek  | flow_toggle |
      | Torrid   | 01. Total Brand | 2024-W01  | 2024-W10 | New         |

    Examples: BDN
      | location               | product | startWeek | endWeek  | flow_toggle |
      | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.3  Pareto Details - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details
  Scenario Outline: 1.5.3 - Pareto Details - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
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

    Examples: TRD
      | location | product     | startWeek | endWeek  | midStart | midEnd   | legend_item | metric | search1 | search2         |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | R$ Sales    | FGM %  | Denim   | Dresses; Skirts |

    Examples: BDN
      | location               | product | startWeek | endWeek  | midStart | midEnd   | legend_item | metric | search1 | search2         |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | R$ Sales    | FGM %  | Denim   | Dresses; Skirts |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.4  Pareto Details View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details @configure
  Scenario Outline: 1.5.4 - Pareto Details View - Configure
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
    When I toggle the visibility of "<metric>" in Performance Configure
    And I apply Performance Configure changes
    Then the Performance view should display data accurately
    When I open Performance Configure
    And I reset Performance Configure to default
    Then the Performance view should display data accurately

    Examples: TRD
      | location | product     | startWeek | endWeek  | metric |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W26 | FGM %  |

    Examples: BDN
      | location               | product | startWeek | endWeek  | metric |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | FGM %  |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.5.5  Pareto Details View - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @performance @pareto-details @data-refresh
  Scenario Outline: 1.5.5 - Pareto Details View - Data Refresh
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

    
    Examples: TRD
      | location | product     | startWeek | endWeek  | flow_toggle |
      | Torrid   | 01. Total Brand | 2024-W01  | 2024-W10 | New         |

    Examples: BDN
      | location               | product | startWeek | endWeek  | flow_toggle |
      | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 | Flow        |
