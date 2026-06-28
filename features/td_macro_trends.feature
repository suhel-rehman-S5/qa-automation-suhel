Feature: TD Macro Trends

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.10.1  TD Macro Trends - Summary View
  # ──────────────────────────────────────────────────────────────────────────────

  @td-macro-trends @summary-view
  Scenario Outline: 1.10.1 - TD Macro Trends - Summary View
    Given I open the "Top Down" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to TD Macro Trends
    And I navigate to "Summary View" in TD Macro Trends
    Then the TD Macro Trends Summary View displays data accurately
    Then the Summary View metrics are accurate for the selected scope
    Then the Summary View displays data for the last 12 months
    When I click the "YTD" timeframe toggle in Summary View
    Then the Summary View updates for the "YTD" timeframe
    When I click the "STD" timeframe toggle in Summary View
    Then the Summary View updates for the "STD" timeframe
    When I click the "QTD" timeframe toggle in Summary View
    Then the Summary View updates for the "QTD" timeframe
    When I click the "MTD" timeframe toggle in Summary View
    Then the Summary View updates for the "MTD" timeframe
    When I click the "LW" timeframe toggle in Summary View
    Then the Summary View updates for the "LW" timeframe
    When I open Session Filters
    And I select a value in the "Product" session filter
    And I submit the Session Filters
    Then the Summary View is not updated by the Session Filters
    When I toggle the first metric in the Summary View graph legend
    Then the metric is hidden from the Summary View graph
    When I toggle the first metric in the Summary View graph legend
    Then the metric is visible in the Summary View graph
    Then the Choice Productivity donuts display the correct color scheme
    Then the New Flow and Living on Floor metrics are displayed correctly
    When I navigate to "Geo Trends" via the TD Macro Trends Fast Nav
    Then the Geo Trends view loads successfully
    When I navigate to "Summary View" via the TD Macro Trends Fast Nav
    Then the TD Macro Trends Summary View displays data accurately
    When I zoom in on the Global Region Volume and Trend map
    Then the map zoom is applied successfully
    When I zoom out on the Global Region Volume and Trend map
    Then the map reverts to the original zoom level

    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 048. Wovens | 2024-W32  | 2024-W38 |

    
    # Examples: BDN
    #   | location               | product       | startWeek | endWeek  |
    #   | Direct and Marketplace | Childrenswear | 2024-W32  | 2024-W38 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.10.2  TD Macro Trends - Geo Trends
  # ──────────────────────────────────────────────────────────────────────────────

  @td-macro-trends @geo-trends
  Scenario Outline: 1.10.2 - TD Macro Trends - Geo Trends
    Given I open the "Top Down" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to "Geo Trends" in TD Macro Trends
    Then the Geo Trends view loads successfully
    Then the Geo Trends metrics are accurate for the selected scope
    Then the Geo Trends displays data for the last 12 months
    When I click the "YTD" timeframe toggle in Geo Trends
    Then the Geo Trends updates for the "YTD" timeframe
    When I click the "STD" timeframe toggle in Geo Trends
    Then the Geo Trends updates for the "STD" timeframe
    When I click the "QTD" timeframe toggle in Geo Trends
    Then the Geo Trends updates for the "QTD" timeframe
    When I click the "MTD" timeframe toggle in Geo Trends
    Then the Geo Trends updates for the "MTD" timeframe
    When I click the "LW" timeframe toggle in Geo Trends
    Then the Geo Trends updates for the "LW" timeframe
    When I open Session Filters
    And I select a value in the "Product" session filter
    And I submit the Session Filters
    Then the Geo Trends view is not updated by the Session Filters
    When I click a colored circle on the Global Region Volume and Trend map
    Then the line graphs are displayed on the right side of the Geo Trends view
    When I toggle the first metric in the Geo Trends map legend
    Then the metric is hidden from the Geo Trends map
    When I toggle the first metric in the Geo Trends map legend
    Then the metric is visible in the Geo Trends map
    Then the New Flow and Living on Floor metrics are displayed in Geo Trends
    When I zoom in on the Global Region Volume and Trend map
    Then the map zoom is applied successfully
    When I zoom out on the Global Region Volume and Trend map
    Then the map reverts to the original zoom level
    When I select a different Geo Level from the Geo Trends dropdown
    Then the Geo Trends view is updated with the new Geo Level
    And the line graphs are not shown until a map circle is selected

    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 048. Wovens | 2024-W32  | 2024-W38 |

    
    # Examples: BDN
    #   | location               | product       | startWeek | endWeek  |
    #   | Direct and Marketplace | Childrenswear | 2024-W32  | 2024-W38 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.10.3  TD Macro Trends - Macro Mix
  # ──────────────────────────────────────────────────────────────────────────────

  @td-macro-trends @macro-mix
  Scenario Outline: 1.10.3 - TD Macro Trends - Macro Mix
    Given I open the "Top Down" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to "Macro Mix" in TD Macro Trends
    Then the Macro Mix view loads successfully
    Then the Macro Mix metrics are accurate for the selected scope
    Then the Macro Mix displays data for the last 12 months
    When I click the "YTD" timeframe toggle in Macro Mix
    Then the Macro Mix updates for the "YTD" timeframe
    When I click the "STD" timeframe toggle in Macro Mix
    Then the Macro Mix updates for the "STD" timeframe
    When I click the "QTD" timeframe toggle in Macro Mix
    Then the Macro Mix updates for the "QTD" timeframe
    When I click the "MTD" timeframe toggle in Macro Mix
    Then the Macro Mix updates for the "MTD" timeframe
    When I click the "LW" timeframe toggle in Macro Mix
    Then the Macro Mix updates for the "LW" timeframe
    When I open Session Filters
    And I select a value in the "Product" session filter
    And I submit the Session Filters
    Then the Macro Mix is not updated by the Session Filters
    When I hover over a section of the Macro Mix heatmap
    Then the heatmap cell tooltip is displayed with the value
    When I click a section of the Macro Mix heatmap
    And I select a metric using "Select Metric" in the Macro Mix line graphs
    Then the Macro Mix line graphs update with the selected metric
    Then the New Flow and Living on Floor metrics are displayed in Macro Mix
    When I select a different Level from the Macro Mix dropdown
    Then the Macro Mix view is updated with the new Level
    And the Macro Mix line graphs are not shown until a heatmap section is selected

    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 048. Wovens | 2024-W32  | 2024-W38 |

    
    # Examples: BDN
    #   | location               | product       | startWeek | endWeek  |
    #   | Direct and Marketplace | Childrenswear | 2024-W32  | 2024-W38 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.10.4  TD Macro Trends - Top Performers
  # ──────────────────────────────────────────────────────────────────────────────

  @td-macro-trends @top-performers
  Scenario Outline: 1.10.4 - TD Macro Trends - Top Performers
    Given I open the "Top Down" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to "Top Performers" in TD Macro Trends
    Then the Top Performers view loads successfully
    Then the Top Performers metrics are accurate for the selected scope
    Then the Top Performers displays data for the last 12 months
    When I click the "YTD" timeframe toggle in Top Performers
    Then the Top Performers updates for the "YTD" timeframe
    When I click the "STD" timeframe toggle in Top Performers
    Then the Top Performers updates for the "STD" timeframe
    When I click the "QTD" timeframe toggle in Top Performers
    Then the Top Performers updates for the "QTD" timeframe
    When I click the "MTD" timeframe toggle in Top Performers
    Then the Top Performers updates for the "MTD" timeframe
    When I click the "LW" timeframe toggle in Top Performers
    Then the Top Performers updates for the "LW" timeframe
    When I navigate to "Macro Mix" via the TD Macro Trends Fast Nav
    Then the Macro Mix view loads successfully
    When I navigate to "Top Performers" via the TD Macro Trends Fast Nav
    Then the Top Performers view loads successfully
    Then the New Flow and Living on Floor metrics are displayed in Top Performers
    When I enter a search term in the Top Performers local search
    Then the Top Performers displays items matching the search criteria
    When I clear the Top Performers local search
    Then the Top Performers displays all items
    When I search for multiple values using ";" in the Top Performers local search
    Then the Top Performers displays items matching all search values
    When I select a sort metric from the Top Performers Sort dropdown
    Then the Top Performers images are sorted by the selected metric
    When I toggle the sort direction in Top Performers
    Then the Top Performers images are sorted in the toggled direction
    When I open Session Filters
    And I select a value in the "Product" session filter
    And I submit the Session Filters
    Then the Top Performers view is not updated by the Session Filters
    When I select a limit from the Top Performers Limit dropdown
    Then the Top Performers displays the limited number of results

    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 048. Wovens | 2024-W32  | 2024-W38 |

    
    # Examples: BDN
    #   | location               | product       | startWeek | endWeek  |
    #   | Direct and Marketplace | Childrenswear | 2024-W32  | 2024-W38 |
