Feature: History Grid

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7  BU - Grid View / SKU View
  # ──────────────────────────────────────────────────────────────────────────────

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.1  Grid View - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────
  @history-grid @grid-view
  Scenario Outline: 1.7.1 - History Grid - Grid View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    When I collapse a column in the History Grid
    Then the History Grid column should be collapsed
    When I expand a column in the History Grid
    Then the History Grid column should be expanded
    When I sort the History Grid metric column ascending
    Then the History Grid view should display data accurately
    When I sort the History Grid metric column descending
    Then the History Grid view should display data accurately
    When I click an item in the History Grid Companion View
    Then the corresponding row in the History Grid should be highlighted
    And the selected item in the History Grid Companion View should be highlighted
    When I click a row in the History Grid
    Then the corresponding History Grid Companion View item should be highlighted
    When I use the Order By dropdown to sort History Grid Companion View items
    Then the History Grid view should display data accurately
    When I click the Sort Direction arrow in the History Grid Companion View
    Then the History Grid view should display data accurately
    When I hide the History Grid Companion View
    Then the History Grid Companion View should be hidden
    When I show the History Grid Companion View
    Then the History Grid view should display data accurately
    When I search "<searchTerm>" in Local Search
    Then the History Grid view should display data accurately
    When I navigate to "<altView>" via Fast Nav in History Grid
    Then the History Grid view should display data accurately
    When I navigate to "<mainView>" via Fast Nav in History Grid
    Then the History Grid view should display data accurately
    When I clear the Local Search
    Then the History Grid view should display data accurately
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
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W36" to "2024-W40"
    And I submit the form
    Then the History Grid view should display data accurately
    When I right-click the History Grid and export as "CSV"
    Then the History Grid "CSV" export should be triggered
    When I right-click the History Grid and export as "Excel"
    Then the History Grid "Excel" export should be triggered


    Examples:
      | searchTerm | mainView     | altView         |
      | Swim       | History Grid | History Grid RP |


    # Examples:
    #   | searchTerm | mainView    | altView   |
    #   | Girl       | Nested View | List View |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.2  Grid View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @grid-view @configure
  Scenario Outline: 1.7.2 - History Grid - Grid View - Configure
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to History Grid
    And I navigate to in History Grid
    Then the History Grid view should display data accurately
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    When I open Configure
    And I reset Configure to default
    Then the History Grid view should display data accurately
    When I open Configure
    And I search in the Configure search box
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    When I open Configure
    And I search in the Configure search box
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    When I open Configure
    And I search "Colour Group" in the Configure search box
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    When I save a Configure Favorite named "HG-Config-Test"
    When I navigate to "<altView>" in History Grid
    And I navigate to in History Grid
    Then the "HG-Config-Test" favorite should still be selected


    Examples:
      | altView         |
      | History Grid RP |


    # Examples:
    #   | altView   |
    #   | List View |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.3  Grid View - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @grid-view @data-refresh
  Scenario Outline: 1.7.3 - History Grid - Grid View - Data Refresh
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week 
    And I submit the form
    When I navigate to History Grid
    And I navigate to in History Grid
    Then the History Grid view should display data accurately
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the data should refresh with a spinner and check icon

  # ──────────────────────────────────────────────────────────────────────────────
  # View mapping per environment:
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @sku-view
  Scenario Outline: 1.7.4 - History Grid - SKU View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    When I sort the History Grid metric column ascending
    Then the History Grid view should display data accurately
    When I sort the History Grid metric column descending
    Then the History Grid view should display data accurately
    When I click an item in the History Grid Companion View
    Then the History Grid view should display data accurately
    When I use the Order By dropdown to sort History Grid Companion View items
    Then the History Grid view should display data accurately
    When I click the Sort Direction arrow in the History Grid Companion View
    Then the History Grid view should display data accurately
    When I hide the History Grid Companion View
    Then the History Grid Companion View should be hidden
    When I show the History Grid Companion View
    Then the History Grid view should display data accurately
    When I search "<searchTerm>" in Local Search
    Then the History Grid view should display data accurately
    When I clear the Local Search
    Then the History Grid view should display data accurately
    When I search "red; blue" in Local Search
    Then the History Grid view should display data accurately
    When I clear the Local Search
    Then the History Grid view should display data accurately
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W36" to "2024-W40"
    And I submit the form
    Then the History Grid view should display data accurately
    When I right-click the History Grid and export as "CSV"
    Then the History Grid "CSV" export should be triggered
    When I right-click the History Grid and export as "Excel"
    Then the History Grid "Excel" export should be triggered


    Examples:
      | searchTerm | mainView        |
      | Swim       | History Grid RP |

    # Examples:
    #   | searchTerm | mainView  |
    #   | Girl       | List View |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.5  SKU View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @sku-view @configure
  Scenario Outline: 1.7.5 - History Grid - SKU View - Configure
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    When I open Configure
    And I reset Configure to default
    Then the History Grid view should display data accurately


    Examples:
      | mainView        |
      | History Grid RP |


    # Examples:
    #   | mainView  |
    #   | List View |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.7.6  SKU View - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @sku-view @data-refresh
  Scenario Outline: 1.7.6 - History Grid - SKU View - Data Refresh
    Given I open the "Bottom Up" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week
    And I submit the form
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    When I click the "<flowStatus>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

    Examples:
      | mainView        | flowStatus |
      | History Grid RP | New        |

    # Examples:
    #   | mainView  | flowStatus |
    #   | List View | Launch     |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17  Top Down - Nested View
  # ──────────────────────────────────────────────────────────────────────────────

  @history-grid @grid-view @trd
  Scenario Outline: 1.17.1 - Nested View - Basic Functionality
    Given I open the "Top Down" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    When I collapse a column in the History Grid
    Then the History Grid column should be collapsed
    When I expand a column in the History Grid
    Then the History Grid column should be expanded
    When I sort the History Grid metric column ascending
    Then the History Grid view should display data accurately
    When I sort the History Grid metric column descending
    Then the History Grid view should display data accurately
    When I click an item in the History Grid Companion View
    Then the corresponding row in the History Grid should be highlighted
    And the selected item in the History Grid Companion View should be highlighted
    When I click a row in the History Grid
    Then the corresponding History Grid Companion View item should be highlighted
    When I use the Order By dropdown to sort History Grid Companion View items
    Then the History Grid view should display data accurately
    When I click the Sort Direction arrow in the History Grid Companion View
    Then the History Grid view should display data accurately
    When I hide the History Grid Companion View
    Then the History Grid Companion View should be hidden
    When I show the History Grid Companion View
    Then the History Grid view should display data accurately
    When I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I search "<searchTerm>" in Local Search
    Then the History Grid view should display data accurately
    When I navigate to "<altView>" via Fast Nav in History Grid
    Then the History Grid view should display data accurately
    When I navigate to "<mainView>" via Fast Nav in History Grid
    Then the History Grid view should display data accurately
    When I clear the Local Search
    Then the History Grid view should display data accurately
    When I search "red; blue" in Local Search
    Then the History Grid view should display data accurately
    When I clear the Local Search
    Then the History Grid view should display data accurately
    When I open Session Filters
    Then the Session Filters popover should appear
    When I choose the Price Status in Session Filters
    And I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "<altStartWeek>" to "<altEndWeek>"
    And I submit the form
    Then the History Grid view should display data accurately
    When I right-click the History Grid and export as "CSV"
    Then the History Grid "CSV" export should be triggered
    When I right-click the History Grid and export as "Excel"
    Then the History Grid "Excel" export should be triggered

    Examples: BDN
      | location               | product  | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm | mainView    | altView   | flow_toggle |
      | Direct and Marketplace | Menswear | 2024-W30  | 2024-W36 | 2024-W30     | 2024-W35   | Denim      | Nested View | List View | Flow        |

    # Examples:
    #   | env    | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm | mainView     | altView         | flow_toggle |
    #   | trd-qa | 2024-W26  | 2024-W30 | 2024-W30     | 2024-W35   | Woven      | History Grid | History Grid RP | New         |

  @history-grid @grid-view @configure @trd
  Scenario Outline: 1.17.2 - Nested View - Configure
    Given I open the "Top Down" module
    And I select as Location
    And I select as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to History Grid
    And I navigate to "<mainView>" in History Grid
    Then the History Grid view should display data accurately
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the History Grid view should display data accurately
    When I open Configure
    And I reset Configure to default
    Then the History Grid view should display data accurately

    Examples: BDN
      | location               | product  | startWeek | endWeek  | mainView    |
      | Direct and Marketplace | Menswear | 2024-W30  | 2024-W36 | Nested View |

    # Examples:
    #   | env    | startWeek | endWeek  | mainView     |
    #   | trd-qa | 2024-W26  | 2024-W30 | History Grid |
