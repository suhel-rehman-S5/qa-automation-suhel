Feature: Style Review

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.3.1  Collection View - Threshold Warning  (TRD only — uses TRD-specific products)
  # ──────────────────────────────────────────────────────────────────────────────

  @style-review @collection-view
  Scenario Outline: 1.3.1 - Collection View threshold warning for <product>
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Style Review
    And I navigate to Collection View
    Then the data threshold warning should be "<expected>"

    Examples: TRD
      | product        | expected    |
      | 01. Total Brand    | visible     |
      | 123. Lovesick  | not visible |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.3.2  Collection View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-review @collection-view
  Scenario Outline: 1.3.2 - Collection View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I use the Sort dropdown to sort by a metric in Style Review
    Then the Style Review view should display data accurately
    When I click the Sort Direction arrow in Style Review
    Then the Style Review view should display data accurately
    When I select "<groupBy>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I navigate to "Canvas View" via Fast Nav in Style Review
    Then the Style Review view should display data accurately
    When I navigate to "Collection View" via Fast Nav in Style Review
    Then the Style Review view should display data accurately
    When I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Style Review Session Filters
    Then the Style Review Session Filters should appear
    When I submit the Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "<search1>" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "<search2>" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I click the Style Review Print icon

    
    Examples: TRD
      | location | product     | startWeek | endWeek  | midStart | midEnd   | groupBy   | flow_toggle | search1 | search2   |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | Back Type | New         | Denim   | Red; Blue |

    
    Examples: BDN
      | location               | product | startWeek | endWeek  | midStart | midEnd   | groupBy   | flow_toggle | search1 | search2   |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | Back Type | Flow        | Denim   | Red; Blue |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.3.3 / 1.3.5 / 1.3.8 / 1.3.11  Data Refresh (Group By)
  # ──────────────────────────────────────────────────────────────────────────────

  @style-review @data-refresh
  Scenario Outline: <id> - <view> - Data Refresh
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "<view>" in Style Review
    And I select "<groupBy>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

    
    Examples: TRD
      | id     | view            | location | product     | startWeek | endWeek  | groupBy   |
      | 1.3.3  | Collection View | Torrid   | 01. Total Brand | 2024-W01  | 2024-W10 | Back Type |

      | 1.3.5  | Canvas View     | Torrid   | 01. Total Brand | 2024-W01  | 2024-W10 | Back Type |

      | 1.3.8  | Summary View    | Torrid   | 01. Total Brand | 2024-W01  | 2024-W10 | Back Type |

      | 1.3.11 | Grid View       | Torrid   | 01. Total Brand | 2024-W01  | 2024-W10 | Back Type |

    
    Examples: BDN
      | id     | view            | location               | product | startWeek | endWeek  | groupBy   |
      | 1.3.3  | Collection View | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 | Back Type |

      | 1.3.5  | Canvas View     | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 | Back Type |

      | 1.3.8  | Summary View    | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 | Back Type |

      | 1.3.11 | Grid View       | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 | Back Type |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.3.4  Canvas View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-review @canvas-view
  Scenario Outline: 1.3.4 - Canvas View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Canvas View" in Style Review
    Then the Style Review view should display data accurately
    When I use the Sort dropdown to sort by a metric in Style Review
    Then the Style Review view should display data accurately
    When I click the Sort Direction arrow in Style Review
    Then the Style Review view should display data accurately
    When I select "<groupBy>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I click the "<flow_toggle>" Flow Status Toggle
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
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "<search1>" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "<search2>" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I click the Style Review Print icon

    
    Examples: TRD
      | location | product     | startWeek | endWeek  | midStart | midEnd   | groupBy   | flow_toggle | search1 | search2   |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | Back Type | New         | Denim   | Red; Blue |

    
    Examples: BDN
      | location               | product | startWeek | endWeek  | midStart | midEnd   | groupBy   | flow_toggle | search1 | search2   |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | Back Type | Flow        | Denim   | Red; Blue |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.3.6  Summary View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-review @summary-view
  Scenario Outline: 1.3.6 - Summary View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Summary View" in Style Review
    Then the Style Review view should display data accurately
    And the Style Review view shows Star Metric values
    When I use the Sort dropdown to sort by a metric in Style Review
    Then the Style Review view should display data accurately
    When I click the Sort Direction arrow in Style Review
    Then the Style Review view should display data accurately
    When I select "<groupBy>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Style Review Session Filters
    Then the Style Review Session Filters should appear
    When I submit the Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "<search1>" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "<search2>" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I click the Style Review Print icon

    
    Examples: TRD
      | location | product     | startWeek | endWeek  | midStart | midEnd   | groupBy   | flow_toggle | search1 | search2   |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | Back Type | New         | Denim   | Red; Blue |

    
    Examples: BDN
      | location               | product | startWeek | endWeek  | midStart | midEnd   | groupBy   | flow_toggle | search1 | search2   |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | Back Type | Flow        | Denim   | Red; Blue |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.3.7 / 1.3.13 / 1.3.16  Configure (Summary View / Flow Type / Top TY vs LY)
  # ──────────────────────────────────────────────────────────────────────────────

  @style-review @configure
  Scenario Outline: <id> - <view> View - Configure
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "<view>" in Style Review
    And I open Style Review Configure
    Then the Style Review view should display data accurately
    When I toggle the visibility of "<metric>" in Style Review Configure
    And I apply Style Review Configure changes
    Then the Style Review view should display data accurately
    When I open Style Review Configure
    And I reset Style Review Configure to default
    Then the Style Review view should display data accurately

    
    Examples: TRD
      | id     | view         | location | product     | startWeek | endWeek  | metric |
      | 1.3.7  | Summary View | Torrid   | 01. Total Brand | 2024-W26  | 2024-W26 | FGM %  |

      | 1.3.13 | Flow Type    | Torrid   | 01. Total Brand | 2024-W26  | 2024-W26 | FGM %  |

      | 1.3.16 | Top TY vs LY | Torrid   | 01. Total Brand | 2024-W26  | 2024-W26 | FGM %  |

    
    Examples: BDN
      | id     | view         | location               | product | startWeek | endWeek  | metric |
      | 1.3.7  | Summary View | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | FGM %  |

      | 1.3.13 | Flow Type    | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | FGM %  |

      | 1.3.16 | Top TY vs LY | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | FGM %  |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.3.9  Grid View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-review @grid-view
  Scenario Outline: 1.3.9 - Grid View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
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
    When I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Style Review Session Filters
    Then the Style Review Session Filters should appear
    When I submit the Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "<search1>" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "<search2>" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I select "<groupBy>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I right-click the Style Review Grid body
    And I export the Style Review Grid as "CSV"
    Then the Style Review "CSV" export should be triggered
    When I right-click the Style Review Grid body
    And I export the Style Review Grid as "Excel"
    Then the Style Review "Excel" export should be triggered

    Examples: TRD
      | location | product     | startWeek | endWeek  | midStart | midEnd   | flow_toggle | groupBy   | search1 | search2   |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W26 | 2024-W30 | 2024-W35 | New         | Back Type | Denim   | Red; Blue |

    
    Examples: BDN
      | location               | product | startWeek | endWeek  | midStart | midEnd   | flow_toggle | groupBy   | search1 | search2   |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | 2024-W30 | 2024-W35 | Flow        | Back Type | Denim   | Red; Blue |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.3.10  Grid View - Configure (with Favorites)
  # ──────────────────────────────────────────────────────────────────────────────

  @style-review @grid-view
  Scenario Outline: 1.3.10 - Grid View - Configure
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Grid View" in Style Review
    And I open Style Review Configure
    Then the Style Review view should display data accurately
    When I toggle the visibility of "<metric>" in Style Review Configure
    And I apply Style Review Configure changes
    Then the Style Review view should display data accurately
    When I open Style Review Configure
    And I reset Style Review Configure to default
    Then the Style Review view should display data accurately
    When I open Style Review Configure
    And I search "<configSearch>" in the Style Review Configure search box
    And I toggle the visibility of "<metric2>" in Style Review Configure
    And I toggle the visibility of "<metric2>" in Style Review Configure
    And I apply Style Review Configure changes
    Then the Style Review view should display data accurately
    When I open Style Review Configure
    And I apply Style Review Configure changes
    And I save a Style Review Configure Favorite named "<favoriteName>"
    When I navigate to "Summary View" in Style Review
    And I navigate to "Grid View" in Style Review
    Then the Style Review "<favoriteName>" favorite should still be selected

    
    Examples: TRD
      | location | product     | startWeek | endWeek  | metric | configSearch | metric2   | favoriteName     |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W26 | FGM %  | Sales        | R$ Sales  | SR Test Favorite |

    
    Examples: BDN
      | location               | product | startWeek | endWeek  | metric | configSearch | metric2   | favoriteName     |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | FGM %  | Sales        | R$ Sales  | SR Test Favorite |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.3.12 / 1.3.15  Flow Type / Top TY vs LY - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-review @basic-functionality
  Scenario Outline: <id> - <view> - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "<view>" in Style Review
    Then the Style Review view should display data accurately
    When I use the Sort dropdown to sort by a metric in Style Review
    Then the Style Review view should display data accurately
    When I click the Sort Direction arrow in Style Review
    Then the Style Review view should display data accurately
    When I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Style Review Session Filters
    Then the Style Review Session Filters should appear
    When I submit the Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Style Review Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Style Review view should display data accurately
    When I search "<search1>" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I clear the Style Review Local Search
    Then the Style Review view should display data accurately
    When I search "<search2>" in Style Review Local Search
    Then the Style Review view should display data accurately
    When I click the Style Review Print icon

    
    Examples: TRD
      | id     | view         | location | product     | startWeek | endWeek  | midStart | midEnd   | flow_toggle | search1 | search2   |
      | 1.3.12 | Flow Type    | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | New         | Denim   | Red; Blue |

       | 1.3.15 | Top TY vs LY | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | New         | Denim   | Red; Blue |

    
    Examples: BDN
     | id     | view         | location               | product | startWeek | endWeek  | midStart | midEnd   | flow_toggle | search1 | search2   |
     | 1.3.12 | Flow Type    | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | Flow        | Denim   | Red; Blue |

     | 1.3.15 | Top TY vs LY | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | Flow        | Denim   | Red; Blue |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.3.14 / 1.3.17  Flow Type / Top TY vs LY - Flow Status Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @style-review @data-refresh
  Scenario Outline: <id> - <view> - Flow Status Data Refresh
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "<view>" in Style Review
    And I click the "<toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

    
    Examples: TRD
      | id     | view         | location | product     | startWeek | endWeek  | toggle |
      | 1.3.14 | Flow Type    | Torrid   | 01. Total Brand | 2025-W05  | 2025-W10 | New    |

      | 1.3.17 | Top TY vs LY | Torrid   | 01. Total Brand | 2025-W05  | 2025-W10 | New    |

    
    Examples: BDN
      | id     | view         | location               | product | startWeek | endWeek  | toggle |
      | 1.3.14 | Flow Type    | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Flow   |

      | 1.3.17 | Top TY vs LY | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Flow   |

