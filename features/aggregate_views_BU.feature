Feature: Aggregate Views

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.1  Nested Attribute - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @aggregate-views @nested-attribute
  Scenario Outline: 1.6.1 - Nested Attribute View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W36"
    And I submit the form
    When I navigate to Aggregate Views
    And I navigate to "Nested Attribute" in Aggregate Views
    Then the Aggregate Views view should display data accurately
    Then the Details Grid should display data
    When I right-click the grid and export as "CSV"
    Then the "CSV" export should download successfully
    When I right-click the grid and export as "Excel"
    Then the "Excel" export should download successfully
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    When I collapse a product column in the Details Grid
    Then the grid column should be collapsed
    When I expand a product column in the Details Grid
    Then the grid column should be expanded
    When I click a metric column header to sort
    Then the Aggregate Views view should display data accurately
    When I click the metric column header again to reverse sort
    Then the Aggregate Views view should display data accurately
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W36" to "2024-W42"
    And I submit the form
    Then the Aggregate Views view should display data accurately
    When I search "<searchTerm>" in Local Search
    Then the Aggregate Views view should display data accurately
    When I clear the Local Search
    Then the Aggregate Views view should display data accurately
    When I search "Class; Category" in Local Search
    Then the Aggregate Views view should display data accurately
    When I clear the Local Search
    Then the Aggregate Views view should display data accurately
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W35"
    And I submit the form
    Then the Aggregate Views view should display data accurately
    When I click the Print icon
    Then the print dialog should open

    @trd
    Examples: TRD
      | location | product | searchTerm |
      | Torrid   | 048. Wovens  | Denim      |

    @bd
    Examples: BDN
      | location               | product | searchTerm |
      | Direct and Marketplace | Girls   | Denim      |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.2  Nested Attribute View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @aggregate-views @nested-attribute @configure
  Scenario Outline: 1.6.2 - Nested Attribute View - Configure
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W30" to "2024-W36"
    And I submit the form
    When I navigate to Aggregate Views
    And I navigate to "Nested Attribute" in Aggregate Views
    Then the Aggregate Views view should display data accurately
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    When I open Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    When I open Configure
    And I reset Configure to default
    Then the Aggregate Views view should display data accurately
    When I open Configure
    And I search "Gross" in the Configure search box
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    When I open Configure
    And I search "Gross" in the Configure search box
    #Note: Change the GROSS to SALES BASED ON WHAT AVAILABLE IN THE env
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    When I open Configure
    And I search "Gross" in the Configure search box
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    When I save a Configure Favorite named "AV-Config-Test"
    # (Product Details not available on TRD/BDN — re-navigate to Nested Attribute to verify favorite persists)
    When I navigate to "Nested Attribute" via Fast Nav in Aggregate Views
    Then the "AV-Config-Test" favorite should still be selected

    @trd
    Examples: TRD
      | location | product |
      | Torrid   | 048. Wovens |

    @bd
    Examples: BDN
      | location               | product |
      | Direct and Marketplace | Girls   |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.3  Nested Attribute View - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @aggregate-views @nested-attribute @data-refresh
  Scenario Outline: 1.6.3 - Nested Attribute View - Data Refresh
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "2024-W26" to "2024-W30"
    And I submit the form
    When I navigate to Aggregate Views
    And I navigate to "Nested Attribute" in Aggregate Views
    Then the Aggregate Views view should display data accurately
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the data should refresh with a spinner and check icon

    @trd
    Examples: TRD
      | location | product     |
      | Torrid   | 048. Wovens |

    @bd
    Examples: BDN
      | location               | product |
      | Direct and Marketplace | Girls   |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.4  Product Details - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @aggregate-views @product-details
  Scenario Outline: 1.6.4 - Product Details View - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Aggregate Views
    And I navigate to "Nested Attribute" in Aggregate Views
    Then the Aggregate Views view should display data accurately
    And I navigate to "Product Details" in Aggregate Views
    Then the Details Grid should display data
    When I click a metric column header to sort
    Then the Aggregate Views view should display data accurately
    When I click the metric column header again to reverse sort
    Then the Aggregate Views view should display data accurately
    When I search "<searchTerm>" in Local Search
    Then the Aggregate Views view should display data accurately
    When I clear the Local Search
    Then the Aggregate Views view should display data accurately
    When I search "Class; Category" in Local Search
    Then the Aggregate Views view should display data accurately
    When I clear the Local Search
    Then the Aggregate Views view should display data accurately
    When I open Session Filters
    Then the Session Filters popover should appear
    When I submit the Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Session Filters
    Then the data should refresh with a spinner and check icon
    When I open the Hindsighting period date picker
    And I select fiscal week "<altStartWeek>" to "<altEndWeek>"
    And I submit the form
    Then the Aggregate Views view should display data accurately
    When I right-click the grid and export as "CSV"
    Then the "CSV" export should download successfully
    When I right-click the grid and export as "Excel"
    Then the "Excel" export should download successfully
    When I click the Print icon
    Then the print dialog should open

    @trd
    Examples: TRD
      | location | product       | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm |
      | Torrid   | 048. Wovens   | 2024-W30  | 2024-W36 | 2024-W36     | 2024-W40   | Denim      |

    @bd
    Examples: BDN
      | location               | product | startWeek | endWeek  | altStartWeek | altEndWeek | searchTerm |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W36     | 2024-W40   | Girl       |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.5  Product Details View - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @aggregate-views @product-details @configure
  Scenario Outline: 1.6.5 - Product Details View - Configure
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
    When I open Configure
    And I toggle the first available metric in Configure
    And I apply Configure changes
    Then the Aggregate Views view should display data accurately
    When I open Configure
    And I reset Configure to default
    Then the Aggregate Views view should display data accurately

    @trd
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 048. Wovens | 2024-W30  | 2024-W36 |

    @bd
    Examples: BDN
      | location               | product     | startWeek | endWeek  |
      | Direct and Marketplace | Girls       | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.6.6  Product Details View - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @aggregate-views @product-details @data-refresh
  Scenario Outline: 1.6.6 - Product Details View - Data Refresh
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
    When I click the "New" Flow Status Toggle
    Then the data should refresh with a spinner and check icon

    @trd
    Examples: TRD
      | location | product       | startWeek | endWeek  |
      | Torrid   | 048. Wovens   | 2024-W30  | 2024-W36 |

    @bd
    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
