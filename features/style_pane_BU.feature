Feature: Style Pane

  # ──────────────────────────────────────────────────────────────────────────────
  # Environment mapping:
  #   trd-qa  →  location = "Torrid",                  product = "048. Wovens"
  #   bdn-qa  →  location = "Direct and Marketplace",  product = "Girls"
  # ──────────────────────────────────────────────────────────────────────────────

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.1  Style Pane - Style Master Data Section
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @master-data
  Scenario Outline: 1.8.1 - Style Pane - Style Master Data Section (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    # Step 1 - Open Style Pane from image-based views
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    When I close the Style Pane
    And I navigate to "Canvas View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    When I close the Style Pane
    And I navigate to "Summary View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    When I close the Style Pane
    And I navigate to "Flow Type" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    When I close the Style Pane
    And I navigate to "Top TY vs LY" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    When I close the Style Pane
    # Step 2 - Open Style Pane from Grid View (green-highlighted row)
    And I navigate to "Grid View" in Style Review
    Then the Style Review view should display data accurately
    When I click a highlighted row in the Style Review Grid
    Then the Style Pane should be open
    # Step 3 - Confirm Style information is correct
    Then the Style Pane should display style information
    # Step 4 - Review Master Data information
    When I navigate to the "Master Data" section in the Style Pane
    Then the Style Pane Master Data section should be visible
    # Step 5 - Confirm fields are not editable
    Then the Style Pane fields should be read only
    When I close the Style Pane

    
    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |

  
    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.2  Style Pane - Style Section
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @style-section
  Scenario Outline: 1.8.2 - Style Pane - Style Section (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    # Step 1 - Review Style Level Information
    When I navigate to the "Style" section in the Style Pane
    Then the Style Pane Style section should be visible
    When I close the Style Pane

    
    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |

   
    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.3  Style Pane - Style Color Section
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @style-color-section
  Scenario Outline: 1.8.3 - Style Pane - Style Color Section (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    When I navigate to the "Style Color" section in the Style Pane
    Then the Style Pane Style Color section should be visible
    # Step 1 - Color swatches are shown
    Then the Style Pane should show style color swatches
    # Step 2 - Style Color information is correct
    Then the Style Pane Style Color information should be correct
    # Step 3 - Image shown for each color is correct
    Then the Style Pane should show a color image
    # Step 4 - Image field is not editable
    Then the Style Pane image field should be read only
    When I close the Style Pane

    
    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |

    
    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.4  Style Pane - Price and Cost
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @price-cost
  Scenario Outline: 1.8.4 - Style Pane - Price and Cost (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    # Step 1 - Validate Price and Cost data fields
    When I navigate to the "Price and Cost" section in the Style Pane
    Then the Style Pane Price and Cost section should be visible
    Then the Style Pane Price and Cost fields should be correct
    When I close the Style Pane

    
    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |

    
    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.5  Style Pane - Lifecycle Parameters
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @lifecycle
  Scenario Outline: 1.8.5 - Style Pane - Lifecycle Parameters (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    # Step 1 - Validate Lifecycle Parameter fields
    When I navigate to the "Lifecycle Parameters" section in the Style Pane
    Then the Style Pane Lifecycle Parameters section should be visible
    Then the Style Pane Lifecycle Parameters fields should be correct
    When I close the Style Pane


    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |

    
    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.6  Style Pane - Store Ranging Parameters
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @store-ranging
  Scenario Outline: 1.8.6 - Style Pane - Store Ranging Parameters (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    # Step 1 - Validate Store Ranging Parameter fields
    When I navigate to the "Store Ranging Parameters" section in the Style Pane
    Then the Style Pane Store Ranging Parameters section should be visible
    Then the Style Pane Store Ranging Parameters fields should be correct
    When I close the Style Pane

    
    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |

    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.7  Style Pane - Planning Parameters
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @planning
  Scenario Outline: 1.8.7 - Style Pane - Planning Parameters (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    # Step 1 - Validate Planning Parameter fields
    When I navigate to the "Planning Parameters" section in the Style Pane
    Then the Style Pane Planning Parameters section should be visible
    Then the Style Pane Planning Parameters fields should be correct
    When I close the Style Pane

    
    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |

  
    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.8  Style Pane - Style Color Summary
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @color-summary
  Scenario Outline: 1.8.8 - Style Pane - Style Color Summary (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    # Step 1 - Validate Style Color Summary metric values (life to date)
    When I navigate to the "Style Color Summary" section in the Style Pane
    Then the Style Pane Style Color Summary section should be visible
    Then the Style Pane Style Color Summary metrics should be correct
    When I close the Style Pane

   
    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |


    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.9  Style Pane - Style Summary
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @style-summary
  Scenario Outline: 1.8.9 - Style Pane - Style Summary (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    # Step 1 - Validate aggregate Style performance values (life to date)
    When I navigate to the "Style Summary" section in the Style Pane
    Then the Style Pane Style Summary section should be visible
    Then the Style Pane Style Summary metrics should be correct
    When I close the Style Pane

    
    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |

    
    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.10  Style Pane - Other Attributes
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @other-attributes
  Scenario Outline: 1.8.10 - Style Pane - Other Attributes (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    # Step 1 - Review Other Attributes Information
    When I navigate to the "Other Attributes" section in the Style Pane
    Then the Style Pane Other Attributes section should be visible
    When I close the Style Pane

   
    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |

   
    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.11  Style Pane - Close Panel
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @close-pane
  Scenario Outline: 1.8.11 - Style Pane - Close Panel (<env>)
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Review
    And I navigate to "Collection View" in Style Review
    Then the Style Review view should display data accurately
    When I click a product image in Style Review
    Then the Style Pane should be open
    # Step 1 - Close the style pane via the X icon
    When I close the Style Pane
    Then the Style Pane should be closed

    
    @trd
    Examples:
      | env    | location | product     | startWeek | endWeek  |
      | trd-qa | Torrid   | 048. Wovens | 2024-W26  | 2024-W30 |

    
    @bd
    Examples:
      | env    | location               | product | startWeek | endWeek  |
      | bdn-qa | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |
