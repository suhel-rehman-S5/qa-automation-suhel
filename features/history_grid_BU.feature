Feature: History Grid

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.1  Grid View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────
  # View mapping per environment:
  #   trd-qa  →  mainView = "History Grid",  altView = "History Grid RP"
  #   bdn-qa  →  mainView = "Nested View",   altView = "List View"
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @grid-view
  Scenario Outline: 1.7.1 - History Grid - Grid View - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 1 - Access the view
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    # 2 - Configure: change attributes displayed
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    # 3 - Collapse/Expand grid columns
    When I collapse a column in the History Grid
    Then the History Grid column should be collapsed
    When I expand a column in the History Grid
    Then the History Grid column should be expanded
    # 4 - Sort metric column ascending then descending
    When I sort the History Grid metric column ascending
    Then the History Grid view should display data accurately
    When I sort the History Grid metric column descending
    Then the History Grid view should display data accurately
    # 5 - Select item in Companion View
    When I click an item in the History Grid Companion View
    Then the corresponding row in the History Grid should be highlighted
    And the selected item in the History Grid Companion View should be highlighted
    # 6 - Select row in History Grid
    When I click a row in the History Grid
    Then the corresponding History Grid Companion View item should be highlighted
    # 7 - Order By dropdown in Companion View
    When I use the Order By dropdown to sort History Grid Companion View items
    Then the History Grid view should display data accurately
    # 8 - Sort Direction arrow in Companion View
    When I click the Sort Direction arrow in the History Grid Companion View
    Then the History Grid view should display data accurately
    # 9 - Show and hide Companion View
    When I hide the History Grid Companion View
    Then the History Grid Companion View should be hidden
    When I show the History Grid Companion View
    Then the History Grid view should display data accurately
    # 11 - Local Search: enter search term
    When I search "<searchTerm>" in Local Search
    Then the History Grid view should display data accurately
    # 12 - Navigate to alt view via Fast Nav
    When I navigate to "<altView>" via Fast Nav in History Grid
    Then the History Grid view should display data accurately
    # 13 - Navigate back to main view via Fast Nav
    When I navigate to "<mainView>" via Fast Nav in History Grid
    Then the History Grid view should display data accurately
    # 14 - Local Search: null out field
    When I clear the Local Search
    Then the History Grid view should display data accurately
    # 15 - Multi-term search using semicolons
    When I search "red; blue" in Local Search
    Then the History Grid view should display data accurately
    When I clear the Local Search
    Then the History Grid view should display data accurately
    # 16-18 - Session Filters: open, choose a filter, submit and remove
    When I open Session Filters
    Then the Session Filters popover should appear
    When I choose the Price Status in Session Filters
    And I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    # 19 - Adjust Scope for different Start and End Week
    When I open the Hindsighting period date picker
    And I select fiscal week "<altStartWeek>" to "<altEndWeek>"
    And I submit the form
    Then the History Grid view should display data accurately
    # 20 - Right Click in Grid and Export
    When I right-click the History Grid and export as "CSV"
    Then the History Grid "CSV" export should be triggered
    When I right-click the History Grid and export as "Excel"
    Then the History Grid "Excel" export should be triggered

    
    Examples:
      | env    | location | product       | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm | mainView     | altView         |
      | trd-qa | Torrid   | 048. Wovens | 2024-W30  | 2024-W36 | 2024-W36     | 2024-W40   | Swim       | History Grid | History Grid RP |

     
    Examples:
      | env    | location               | product | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm | mainView    | altView   |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W36     | 2024-W40   | Girl       | Nested View | List View |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.2  Grid View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @grid-view @configure
  Scenario Outline: 1.7.2 - History Grid - Grid View - Configure (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    # 1-2 - Open Configure (Wrench Icon), show/hide a metric
    When I open Configure
    And I toggle the first available metric in Configure
    # 4 - Apply changes with green check
    And I apply Configure changes
    Then the History Grid view should display data accurately
    # 5 - Reset Configure to default
    When I open Configure
    And I reset Configure to default
    Then the History Grid view should display data accurately
    # 6 - Search and add/remove metrics
    When I open Configure
    And I search "<configMetric>" in the Configure search box
    #We need to chnage the below step to toggle the first available metric in Configure instead of toggling the first available metric in Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    # 7 - Add a child version of a metric
    When I open Configure
    And I search "<configMetric>" in the Configure search box
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    # 8 - Unselect a newly added child metric
    When I open Configure
    And I search "Colour Group" in the Configure search box
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    # 9 - Save a favorite
    When I save a Configure Favorite named "HG-Config-Test"
    # 10 - Navigate away and back; verify favorite persists
    When I navigate to "<altView>" in History Grid
    And I navigate to "<mainView>" in History Grid
    Then the "HG-Config-Test" favorite should still be selected

    
    Examples:
      | env    | location | product       | startWeek | endWeek  | mainView     | altView         | configMetric |
      | trd-qa | Torrid   | 055. Swimwear | 2024-W30  | 2024-W36 | History Grid | History Grid RP | Sales        |

    
    Examples:
      | env    | location               | product | startWeek | endWeek  | mainView    | altView   | configMetric |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Nested View | List View | Colour Group |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.3  Grid View - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @grid-view @data-refresh
  Scenario Outline: 1.7.3 - History Grid - Grid View - Data Refresh (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    # 1 - Configure, make a selection, Apply — triggers data refresh
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the data should refresh with a spinner and check icon

    
    Examples:
      | env    | location | product       | startWeek | endWeek  | mainView     |
      | trd-qa | Torrid   | 055. Swimwear | 2024-W30  | 2024-W36 | History Grid |

    
    Examples:
      | env    | location               | product | startWeek | endWeek  | mainView    |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Nested View |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.4  SKU View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────
  # View mapping per environment:
  #   trd-qa  →  mainView = "History Grid RP"
  #   bdn-qa  →  mainView = "List View"
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @sku-view
  Scenario Outline: 1.7.4 - History Grid - SKU View - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 1 - Access the view
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    # 2-3 - Sort metric column ascending then descending
    When I sort the History Grid metric column ascending
    Then the History Grid view should display data accurately
    When I sort the History Grid metric column descending
    Then the History Grid view should display data accurately
    # 4 - Select item in Companion View; grid filters based on selection
    When I click an item in the History Grid Companion View
    Then the History Grid view should display data accurately
    # 5 - Order By dropdown in Companion View
    When I use the Order By dropdown to sort History Grid Companion View items
    Then the History Grid view should display data accurately
    # 6 - Sort Direction arrow in Companion View
    When I click the Sort Direction arrow in the History Grid Companion View
    Then the History Grid view should display data accurately
    # 7 - Show/hide Companion View
    When I hide the History Grid Companion View
    Then the History Grid Companion View should be hidden
    When I show the History Grid Companion View
    Then the History Grid view should display data accurately
    # 9 - Local Search: enter search term
    When I search "<searchTerm>" in Local Search
    Then the History Grid view should display data accurately
    # 10 - Local Search: null out field
    When I clear the Local Search
    Then the History Grid view should display data accurately
    # 11 - Multi-term search using semicolons
    When I search "red; blue" in Local Search
    Then the History Grid view should display data accurately
    When I clear the Local Search
    Then the History Grid view should display data accurately
    # 12-14 - Session Filters: open, submit, remove
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    # 15 - Adjust Scope for different Start and End Week
    When I open the Hindsighting period date picker
    And I select fiscal week "<altStartWeek>" to "<altEndWeek>"
    And I submit the form
    Then the History Grid view should display data accurately
    # 16 - Right Click in Grid and Export
    When I right-click the History Grid and export as "CSV"
    Then the History Grid "CSV" export should be triggered
    When I right-click the History Grid and export as "Excel"
    Then the History Grid "Excel" export should be triggered

    
    Examples:
      | env    | location | product       | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm | mainView        |
      | trd-qa | Torrid   | 055. Swimwear | 2024-W30  | 2024-W36 | 2024-W36     | 2024-W40   | Swim       | History Grid RP |

   
    Examples:
      | env    | location               | product | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm | mainView  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W36     | 2024-W40   | Girl       | List View |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.5  SKU View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @sku-view @configure
  Scenario Outline: 1.7.5 - History Grid - SKU View - Configure (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    # 1-2 - Open Configure (Wrench Icon), show/hide a metric
    When I open Configure
    And I toggle the first available metric in Configure
    # 4 - Apply changes with green check
    And I apply Configure changes
    Then the History Grid view should display data accurately
    # 5 - Reset Configure to default
    When I open Configure
    And I reset Configure to default
    Then the History Grid view should display data accurately

    
    Examples:
      | env    | location | product       | startWeek | endWeek  | mainView        |
      | trd-qa | Torrid   | 055. Swimwear | 2024-W30  | 2024-W36 | History Grid RP |

    
    Examples:
      | env    | location               | product | startWeek | endWeek  | mainView  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | List View |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.6  SKU View - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @sku-view @data-refresh
  Scenario Outline: 1.7.6 - History Grid - SKU View - Data Refresh (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    # 1 - Click on a Flow Status Toggle (env-specific: trd-qa=New, bdn-qa=Launch)
    When I click the "Launch" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

    
    Examples:
      | env    | location | product       | startWeek | endWeek  | mainView        | flowStatus |
      | trd-qa | Torrid   | 055. Swimwear | 2024-W30  | 2024-W36 | History Grid RP | New        |

    
    Examples:
      | env    | location               | product | startWeek | endWeek  | mainView  | flowStatus |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | List View | Launch     |

  # ──────────────────────────────────────────────────────────────────────────────
