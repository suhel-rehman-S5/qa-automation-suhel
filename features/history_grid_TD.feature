Feature: History Grid

  @history-grid @grid-view
  Scenario Outline: 1.17.1 - Nested View - Basic Functionality (<env>)
    Given I open the "Top Down" module
    And I select "<location>" as Location
    And I select "<product>" as Product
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

    Examples:
      | env    | location     | product   | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm | mainView    | altView   | flow_toggle |
      | bdn-qa | Direct and Marketplace | Womenswear | 2024-W30 | 2024-W36 | 2024-W30     | 2024-W35   | Denim      | Nested View | List View | Flow      |

    Examples:
      | env    | location | product     | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm | mainView     | altView         | flow_toggle |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 | 2024-W30     | 2024-W35   | Woven      | History Grid | History Grid RP | New         |

  @history-grid @grid-view @configure
  Scenario Outline: 1.17.2 - Nested View - Configure (<env>)
    Given I open the "Top Down" module
    And I select "<location>" as Location
    And I select "<product>" as Product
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

    Examples:
      | env    | location     | product   | startWeek | endWeek  | mainView    |
      | bdn-qa | Direct and Marketplace | Womenswear | 2024-W30 | 2024-W36 | Nested View |

    Examples:
      | env    | location | product     | startWeek | endWeek  | mainView     |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 | History Grid |
