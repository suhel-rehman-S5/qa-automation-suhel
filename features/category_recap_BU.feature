Feature: Category Recap

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.1  Category Summary - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @category-summary
  Scenario Outline: 1.4.1 - Category Summary - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "Category Summary" in Category Recap
    Then the Category Recap view should display data accurately
    When I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    Then the Category Recap view should display data accurately
    When I navigate to "Product Mix" via Fast Nav in Category Recap
    Then the Category Recap view should display data accurately
    When I navigate to "Category Summary" via Fast Nav in Category Recap
    Then the Category Recap view should display data accurately
    When I open Category Recap Session Filters
    Then the Category Recap Session Filters should appear
    When I submit the Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Category Recap view should display data accurately
    When I right-click the Category Recap Grid body
    And I export the Category Recap Grid as "CSV"
    Then the Category Recap "CSV" export should be triggered
    When I right-click the Category Recap Grid body
    And I export the Category Recap Grid as "Excel"
    Then the Category Recap "Excel" export should be triggered
    When I search "<search1>" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    When I clear the Category Recap Local Search
    Then the Category Recap view should display data accurately
    When I search "<search2>" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    When I click the Category Recap Print icon

    Examples: TRD
      | location | product     | startWeek | endWeek  | midStart | midEnd   | search1 | search2         |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | Denim   | Dresses; Skirts |

    Examples: BDN
      | location               | product | startWeek | endWeek  | midStart | midEnd   | search1 | search2         |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | Denim   | Dresses; Skirts |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.2 / 1.4.7  Category Summary / Productivity - Configure
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @configure
  Scenario Outline: <id> - <view> - Configure
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "<view>" in Category Recap
    And I open Category Recap Configure
    Then the Category Recap view should display data accurately
    When I toggle the visibility of "<metric>" in Category Recap Configure
    And I apply Category Recap Configure changes
    Then the Category Recap view should display data accurately
    When I open Category Recap Configure
    And I reset Category Recap Configure to default
    Then the Category Recap view should display data accurately

    Examples: TRD
      | id    | view             | location | product     | startWeek | endWeek  | metric     |
      | 1.4.2 | Category Summary | Torrid   | 01. Total Brand | 2024-W26  | 2024-W26 | Unit Sales |
      | 1.4.7 | Productivity     | Torrid   | 01. Total Brand | 2024-W26  | 2024-W26 | Unit Sales |

    Examples: BDN
      | id    | view             | location               | product | startWeek | endWeek  | metric     |
      | 1.4.2 | Category Summary | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | Unit Sales |
      | 1.4.7 | Productivity     | Direct and Marketplace | Girls   | 2024-W30  | 2024-W30 | Unit Sales |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.3 / 1.4.5 / 1.4.8  Category Summary / Product Mix / Productivity - Data Refresh
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @data-refresh
  Scenario Outline: <id> - <view> - Data Refresh
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "<view>" in Category Recap
    And I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon

    
    Examples: TRD
      | id    | view             | location | product     | startWeek | endWeek  |
      | 1.4.3 | Category Summary | Torrid   | 01. Total Brand | 2024-W01  | 2024-W10 |
      | 1.4.5 | Product Mix      | Torrid   | 01. Total Brand | 2024-W01  | 2024-W10 |
      | 1.4.8 | Productivity     | Torrid   | 01. Total Brand | 2024-W01  | 2024-W10 |

    Examples: BDN
      | id    | view             | location               | product | startWeek | endWeek  |
      | 1.4.3 | Category Summary | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 |
      | 1.4.5 | Product Mix      | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 |
      | 1.4.8 | Productivity     | Direct and Marketplace | Girls   | 2024-W26  | 2024-W30 |


  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.4  Product Mix - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @product-mix
  Scenario Outline: 1.4.4 - Product Mix - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "Product Mix" in Category Recap
    Then the Category Recap view should display data accurately
    When I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    Then the Category Recap view should display data accurately
    When I open Category Recap Session Filters
    Then the Category Recap Session Filters should appear
    When I submit the Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Category Recap view should display data accurately
    When I click the Category Recap Print icon

    Examples: TRD
      | location | product     | startWeek | endWeek  | midStart | midEnd   |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 |

    Examples: BDN
      | location               | product | startWeek | endWeek  | midStart | midEnd   |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.4.6  Productivity - Basic Functionality
  # ──────────────────────────────────────────────────────────────────────────────

  @category-recap @productivity
  Scenario Outline: 1.4.6 - Productivity - Basic Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Category Recap
    And I navigate to "Productivity" in Category Recap
    Then the Category Recap view should display data accurately
    When I select "Class" from the Group By dropdown
    Then the data should refresh with a spinner and check icon
    When I toggle the "<legend_item>" legend item in the Productivity graph
    Then the Category Recap view should display data accurately
    When I click a thumbnail in the Productivity view
    Then the Category Recap view should display data accurately
    When I use the Sort dropdown to sort by a metric in Category Recap
    Then the Category Recap view should display data accurately
    When I click the Sort Direction arrow in Category Recap
    Then the Category Recap view should display data accurately
    And I click the "<flow_toggle>" Flow Status Toggle
    Then the data should refresh with a spinner and check icon
    When I open Category Recap Session Filters
    Then the Category Recap Session Filters should appear
    When I submit the Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    When I remove all Category Recap Session Filters
    Then the data should refresh with a spinner and check icon
    And I open the Hindsighting period date picker
    And I select fiscal week "<midStart>" to "<midEnd>"
    And I submit the form
    Then the Category Recap view should display data accurately
    When I search "<search1>" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    When I navigate to "Category Summary" via Fast Nav in Category Recap
    Then the Category Recap view should display data accurately
    When I navigate to "Productivity" via Fast Nav in Category Recap
    Then the Category Recap view should display data accurately
    When I clear the Category Recap Local Search
    Then the Category Recap view should display data accurately
    When I search "<search2>" in Category Recap Local Search
    Then the Category Recap view should display data accurately
    When I click the Category Recap Print icon

    Examples: TRD
      | location | product     | startWeek | endWeek  | midStart | midEnd   | legend_item | flow_toggle | search1 | search2         |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 | 2024-W30 | 2024-W35 | # CCs       | New         | Denim   | Dresses; Skirts |

    Examples: BDN
      | location               | product | startWeek | endWeek  | midStart | midEnd   | legend_item | flow_toggle | search1 | search2         |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | 2024-W30 | 2024-W35 | # CCs       | Flow        | Denim   | Dresses; Skirts |
