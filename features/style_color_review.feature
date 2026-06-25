Feature: Style Color Review

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.  Test for # of Items Threshold
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @threshold
  Scenario Outline: 1.2.1 - Test for # of Items Threshold
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Collection View" in Style Color Review
    Then the data threshold warning should be "<expected>"

    Examples: TRD
      | location | product           | startWeek | endWeek  | expected    |
      | Torrid   | 048. Wovens   | 2024-W26  | 2024-W30 | visible     |
      | Torrid   | 123. Lovesick     | 2024-W26  | 2024-W30 | not visible |

    Examples: BDN
      | location               | product | startWeek | endWeek  | expected |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | visible  |

  # ──────────────────────────────────────────────────────────────────────────────
  # 2.  Collection View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @collection-view
  Scenario Outline: 1.2.2 - Collection View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form

    When I navigate to Style Color Review
    And I navigate to "Collection View" in Style Color Review
    Then the Style Color Review view should display data accurately
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    When I click the Sort direction arrow
    Then the view should update successfully
    When I select "Price Status" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I navigate to "Canvas View" via Fast Nav
    Then the Style Color Review view should display data accurately
    When I navigate to "Collection View" via Fast Nav
    Then the Style Color Review view should display data accurately
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    When I click the Print icon
    Then the print dialog should open

    Examples: TRD
      | location | product         | startWeek | endWeek  | flow_toggle |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | New         |

    Examples: BDN
      | location               | product | startWeek | endWeek  | flow_toggle |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 3.  Data Refresh (Collection / Canvas / Summary / Grid View)
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @data-refresh
  Scenario Outline: <id> - <view> - Data Refresh
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "<view>" in Style Color Review
    And I select "<group_by>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

    Examples: TRD
      | id     | view             | location | product         | startWeek | endWeek  | group_by  |
      | 1.2.3  | Collection View  | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 | Back Type |
      | 1.2.5  | Canvas View      | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 | Back Type |
      | 1.2.8  | Summary View     | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 | Back Type |
      | 1.2.11 | Grid View        | Torrid   | 048. Wovens | 2024-W01  | 2024-W10 | Back Type |

    Examples: BDN
      | id     | view             | location               | product | startWeek | endWeek  | group_by     |
      | 1.2.3  | Collection View  | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status |
      | 1.2.5  | Canvas View      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status |
      | 1.2.8  | Summary View     | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status |
      | 1.2.11 | Grid View        | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status |

  # ──────────────────────────────────────────────────────────────────────────────
  # 4.  Canvas View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @canvas-view
  Scenario Outline: 1.2.4 - Canvas View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Canvas View" in Style Color Review
    Then the Style Color Review view should display data accurately
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    When I click the Sort direction arrow
    Then the view should update successfully
    When I select "<group_by>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I navigate to "Collection View" via Fast Nav
    Then the Style Color Review view should display data accurately
    When I navigate to "Canvas View" via Fast Nav
    Then the Style Color Review view should display data accurately
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    When I click the Print icon
    Then the print dialog should open

    Examples: TRD
      | location | product         | startWeek | endWeek  | group_by  | flow_toggle |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | Back Type | New         |

    Examples: BDN
      | location               | product | startWeek | endWeek  | group_by     | flow_toggle |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 6.  Summary View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @summary-view
  Scenario Outline: 1.2.6 - Summary View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Summary View" in Style Color Review
    Then the Style Color Review view should display data accurately
    Then the Star Metric values should be visible
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    When I click the Sort direction arrow
    Then the view should update successfully
    When I select "<group_by>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    When I click the Print icon
    Then the print dialog should open

    Examples: TRD
      | location | product         | startWeek | endWeek  | group_by  | flow_toggle |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | Back Type | New         |

    Examples: BDN
      | location               | product | startWeek | endWeek  | group_by     | flow_toggle |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 7.  Summary View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @summary-view
  Scenario Outline: 1.2.7 - Summary View - Configure
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Summary View" in Style Color Review
    And I open Configure
    Then the Style Color Review view should display data accurately
    When I toggle the visibility of "FGM %" in Configure
    And I apply Configure changes
    Then the Style Color Review view should display data accurately
    When I open Configure
    And I reset Configure to default
    Then the Style Color Review view should display data accurately

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 9.  Grid View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @grid-view
  Scenario Outline: 1.2.9 - Grid View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Grid View" in Style Color Review
    Then the Style Color Review view should display data accurately
    When I click an item in the Companion View
    Then the corresponding Grid row should be highlighted
    When I click a row in the Grid
    Then the corresponding Companion View item should be highlighted
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    When I click the Sort direction arrow
    Then the view should update successfully
    When I select "<group_by>" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I navigate to "Canvas View" via Fast Nav
    Then the Style Color Review view should display data accurately
    When I navigate to "Grid View" via Fast Nav
    Then the Style Color Review view should display data accurately
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    When I minimize the Companion View
    Then the Companion View should be minimized
    When I expand the Companion View
    Then the Style Color Review view should display data accurately
    When I right-click the Grid body
    And I export the Grid as "CSV"
    Then the "CSV" export should be triggered
    When I right-click the Grid body
    And I export the Grid as "Excel"
    Then the "Excel" export should be triggered
    When I click the Print icon
    Then the print dialog should open
    
    Examples: TRD
      | location | product         | startWeek | endWeek  | group_by  | flow_toggle |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | Back Type | New         |

    Examples: BDN
      | location               | product | startWeek | endWeek  | group_by     | flow_toggle |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Price Status | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 10.  Grid View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @grid-view
  Scenario Outline: 1.2.10 - Grid View - Configure
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Grid View" in Style Color Review
    And I open Configure
    Then the Style Color Review view should display data accurately
    When I toggle the visibility of "FGM %" in Configure
    And I apply Configure changes
    Then the Style Color Review view should display data accurately
    When I open Configure
    And I reset Configure to default
    Then the Style Color Review view should display data accurately
    When I open Configure
    And I search "Sales" in the Configure search box
    And I toggle the visibility of "R$ Sales" in Configure
    And I toggle the visibility of "R$ Sales" in Configure
    And I apply Configure changes
    Then the Style Color Review view should display data accurately
    When I open Configure
    And I apply Configure changes
    And I save a Configure Favorite named "SCR Test Favorite"
    When I navigate to "Summary View" in Style Color Review
    And I navigate to "Grid View" in Style Color Review
    Then the "SCR Test Favorite" favorite should still be selected

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 12.  Flow Type - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @flow-type
  Scenario Outline: 1.2.12 - Flow Type - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Flow Type" in Style Color Review
    Then the Style Color Review view should display data accurately
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    When I click the Sort direction arrow
    Then the view should update successfully
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    When I click the Print icon
    Then the print dialog should open

    Examples: TRD
      | location | product         | startWeek | endWeek  | flow_toggle |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | New         |

    Examples: BDN
      | location               | product | startWeek | endWeek  | flow_toggle |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 13.  Flow Type View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @flow-type
  Scenario Outline: 1.2.13 - Flow Type - Configure
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Flow Type" in Style Color Review
    And I open Configure
    Then the Style Color Review view should display data accurately
    When I toggle the visibility of "FGM %" in Configure
    And I apply Configure changes
    Then the Style Color Review view should display data accurately
    When I open Configure
    And I reset Configure to default
    Then the Style Color Review view should display data accurately

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 14.  Data Refresh (Flow Type / Top TY vs LY) - Flow Status Toggle
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @data-refresh
  Scenario Outline: <id> - <view> - Flow Status Data Refresh
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2025-W05" to "2025-W10"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "<view>" in Style Color Review
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

    Examples: TRD
      | id     | view         | location | product         | flow_toggle |
      | 1.2.14 | Flow Type    | Torrid   | 048. Wovens | New         |
      | 1.2.17 | Top TY vs LY | Torrid   | 048. Wovens | New         |

    Examples: BDN
      | id     | view         | location               | product | flow_toggle |
      | 1.2.14 | Flow Type    | Direct and Marketplace | Girls   | Flow        |
      | 1.2.17 | Top TY vs LY | Direct and Marketplace | Girls   | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 15.  Top TY vs LY - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @top-ty-vs-ly
  Scenario Outline: 1.2.15 - Top TY vs LY - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Top TY vs LY" in Style Color Review
    Then the Style Color Review view should display data accurately
    When I use the Sort dropdown to sort by "Net Sales R"
    Then the view should update successfully
    When I click the Sort direction arrow
    Then the view should update successfully
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Style Color Review view should display data accurately
    When I search "Denim" in Local Search
    Then the Style Color Review view should display data accurately
    When I clear the Local Search
    Then the Style Color Review view should display data accurately
    When I search "Red; Blue" in Local Search
    Then the Style Color Review view should display data accurately
    When I click the Print icon
    Then the print dialog should open

    Examples: TRD
      | location | product         | startWeek | endWeek  | flow_toggle |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 | New         |

    Examples: BDN
      | location               | product | startWeek | endWeek  | flow_toggle |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Flow        |

  # ──────────────────────────────────────────────────────────────────────────────
  # 16.  Top TY vs LY View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @style-color-review @configure @top-ty-vs-ly
  Scenario Outline: 1.2.16 - Top TY vs LY - Configure
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Top TY vs LY" in Style Color Review
    And I open Configure
    Then the Style Color Review view should display data accurately
    When I toggle the visibility of "FGM %" in Configure
    And I apply Configure changes
    Then the Style Color Review view should display data accurately
    When I open Configure
    And I reset Configure to default
    Then the Style Color Review view should display data accurately

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 048. Wovens | 2024-W26  | 2024-W26 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |
