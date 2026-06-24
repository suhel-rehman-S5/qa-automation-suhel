Feature: Aggregate Views

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.1  Nested Attribute - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

   @aggregate-views @nested-attribute 
  Scenario: 1.6.1 - Nested Attribute View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "Direct and Marketplace" as Location
    And I select "Girls" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W36"
    And I submit the form
    # 1 - Access the view
    When I navigate to Aggregate Views
    And I navigate to "Nested Attribute" in Aggregate Views
    Then the Aggregate Views view should display data accurately
    # 2 - Confirm Details Grid displays data
    Then the Details Grid should display data
    # 3 - Export via right-click (done immediately after confirming data is present)
    When I right-click the grid and export as "CSV"
    Then the "CSV" export should download successfully
    When I right-click the grid and export as "Excel"
    Then the "Excel" export should download successfully
    # 4 - Configure: show/hide a metric
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    # 4 - Grid header: collapse and expand product column
    When I collapse a product column in the Details Grid
    Then the grid column should be collapsed
    When I expand a product column in the Details Grid
    Then the grid column should be expanded
    # 5 - Sort metric column ascending then descending
    When I click a metric column header to sort
    Then the Aggregate Views view should display data accurately
    When I click the metric column header again to reverse sort
    Then the Aggregate Views view should display data accurately
    # 6 - Scope change to different date range
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W36" to "2024-W42"
    And I submit the form
    Then the Aggregate Views view should display data accurately
    # 7 - Local Search: enter search term
    When I search "Denim" in Local Search
    Then the Aggregate Views view should display data accurately
    # 8 - Local Search: null out field
    When I clear the Local Search
    Then the Aggregate Views view should display data accurately
    # 9 - Multi-term search using semicolons
    When I search "Class; Category" in Local Search
    Then the Aggregate Views view should display data accurately
    When I clear the Local Search
    Then the Aggregate Views view should display data accurately
    # 10 - Session Filters: open
    When I open Session Filters
    Then the Session Filters popover should appear
    # 12 - Session Filters: submit
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    # 13 - Remove all filters
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    # 16 - Adjust Scope for different Start and End Week
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Aggregate Views view should display data accurately
    # 17 - Print
    When I click the Print icon
    Then the print dialog should open

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.2  Nested Attribute View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

   @aggregate-views @nested-attribute @configure 
  Scenario: 1.6.2 - Nested Attribute View - Configure
    Given I open the "Bottom Up" module
    And I select "Torrid" as Location
    And I select "Girls" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W36"
    And I submit the form
    When I navigate to Aggregate Views
    And I navigate to "Nested Attribute" in Aggregate Views
    Then the Aggregate Views view should display data accurately
    # 1 - Open the wrench / Configure
    When I open Configure
    # 2 - Show or hide a metric
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    # 3 - Re-open Configure (drag & drop is manual; verify modal re-opens cleanly)
    When I open Configure
    # 4 - Apply changes with green check
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    # 5 - Reset to default
    When I open Configure
    And I reset Configure to default
    Then the Aggregate Views view should display data accurately
    # 6 - Search in Configure modal and add/remove metrics
    When I open Configure
    And I search "Gross" in the Configure search box
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    # 7 - Search for metric with child versions and add one
    When I open Configure
    And I search "Gross" in the Configure search box
    #Note: Change the GROSS to SALES BASES ON WHAT AVAILBKLE IN THE env
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    # 8 - Re-open and unselect one of the newly added children
    When I open Configure
    And I search "Gross" in the Configure search box
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    # 9 - Save a favorite
    When I save a Configure Favorite named "AV-Config-Test"
    # 10 - Navigate away and back; verify favorite persists
    # (Product Details not available on TRD/BDN — re-navigate to Nested Attribute to verify favorite persists)
    When I navigate to "Nested Attribute" via Fast Nav in Aggregate Views
    Then the "AV-Config-Test" favorite should still be selected

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.3  Nested Attribute View - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @aggregate-views @nested-attribute @data-refresh
  Scenario: 1.6.3 - Nested Attribute View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "Direct and Marketplace" as Location
    And I select "048. Wovens" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Aggregate Views
    And I navigate to "Nested Attribute" in Aggregate Views
    Then the Aggregate Views view should display data accurately
    # 1 - Open Configure, change a metric, apply — triggers data refresh
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the data should refresh with a spinner and check icon

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.4  Product Details - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @aggregate-views @product-details
  Scenario Outline: 1.6.4 - Product Details View - Basic Functionality (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    # 1 - Access the view
    When I navigate to Aggregate Views
    And I navigate to "Nested Attribute" in Aggregate Views
    Then the Aggregate Views view should display data accurately
    # 2 - Navigate into Product Details (click first product row in Details grid)
    And I navigate to "Product Details" in Aggregate Views
    # 3 - Confirm Details Grid displays data
    Then the Details Grid should display data
    # 4 - Click on headers in grid (sort ascending then descending)
    When I click a metric column header to sort
    Then the Aggregate Views view should display data accurately
    When I click the metric column header again to reverse sort
    Then the Aggregate Views view should display data accurately
    # 5 - Local Search: enter search term
    When I search "<searchTerm>" in Local Search
    Then the Aggregate Views view should display data accurately
    # 6 - Local Search: null out field
    When I clear the Local Search
    Then the Aggregate Views view should display data accurately
    # 7 - Multi-term search using semicolons
    When I search "Class; Category" in Local Search
    Then the Aggregate Views view should display data accurately
    When I clear the Local Search
    Then the Aggregate Views view should display data accurately
    # 8-10 - Session Filters: open, submit, remove
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    # 11 - Adjust Scope for different Start and End Week
    When I open the Hindsighting period date picker
    And I select fiscal week "<altStartWeek>" to "<altEndWeek>"
    And I submit the form
    Then the Aggregate Views view should display data accurately
    # 12 - Right-click Grid and Export
    When I right-click the grid and export as "CSV"
    Then the "CSV" export should download successfully
    When I right-click the grid and export as "Excel"
    Then the "Excel" export should download successfully
    # 13 - Print
    When I click the Print icon
    Then the print dialog should open

    
    Examples:
      | env    | location | product       | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm |
      | trd-qa | Torrid   | 055. Swimwear | 2024-W30  | 2024-W36 | 2024-W36     | 2024-W40   | Swim       |

   
    Examples:
      | env    | location               | product | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W36     | 2024-W40   | Girl       |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.5  Product Details View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @aggregate-views @product-details @configure
  Scenario Outline: 1.6.5 - Product Details View - Configure (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Aggregate Views
    And I navigate to "Nested Attribute" in Aggregate Views
    Then the Aggregate Views view should display data accurately
    # Navigate into Product Details (click first product row in Details grid)
    And I navigate to "Product Details" in Aggregate Views
    # 1-2 - Open Configure (Wrench Icon), show/hide a metric
    When I open Configure
    And I toggle the first available metric in Configure
    # 4 - Apply changes with green check
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    # 5 - Reset Configure to default
    When I open Configure
    And I reset Configure to default
    Then the Aggregate Views view should display data accurately

 
    Examples:
      | env    | location | product       | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W30  | 2024-W36 |

   
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.6  Product Details View - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @aggregate-views @product-details @data-refresh
  Scenario Outline: 1.6.6 - Product Details View - Data Refresh (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Aggregate Views
    And I navigate to "Nested Attribute" in Aggregate Views
    Then the Aggregate Views view should display data accurately
    # Navigate into Product Details (click first product row in Details grid)
    And I navigate to "Product Details" in Aggregate Views
    # 1 - Click on a Flow Status Toggle
    When I click the "Launch" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

    
    Examples:
      | env    | location | product       | startWeek | endWeek  |
      | trd-qa | Torrid   | 055. Swimwear | 2024-W30  | 2024-W36 |

    
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────


