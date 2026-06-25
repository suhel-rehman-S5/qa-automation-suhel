Feature: Style Pane
  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.1  Style Pane - Style Master Data Section
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @master-data
  Scenario Outline: 1.8.1 - Style Pane - Style Master Data Section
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
    And I navigate to "Grid View" in Style Review
    Then the Style Review view should display data accurately
    When I click a highlighted row in the Style Review Grid
    Then the Style Pane should be open
    Then the Style Pane should display style information
    When I navigate to the "Master Data" section in the Style Pane
    Then the Style Pane Master Data section should be visible
    Then the Style Pane fields should be read only
    When I close the Style Pane

    
    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

  
    
    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.2  Style Pane - Style Section
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @style-section
  Scenario Outline: 1.8.2 - Style Pane - Style Section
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
    When I navigate to the "Style" section in the Style Pane
    Then the Style Pane Style section should be visible
    When I close the Style Pane

    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

   
    
    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.3  Style Pane - Style Color Section
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @style-color-section
  Scenario Outline: 1.8.3 - Style Pane - Style Color Section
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
    Then the Style Pane should show style color swatches
    Then the Style Pane Style Color information should be correct
    Then the Style Pane should show a color image
    Then the Style Pane image field should be read only
    When I close the Style Pane

    
    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    
    
    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.4  Style Pane - Price and Cost
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @price-cost
  Scenario Outline: 1.8.4 - Style Pane - Price and Cost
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
    When I navigate to the "Price and Cost" section in the Style Pane
    Then the Style Pane Price and Cost section should be visible
    Then the Style Pane Price and Cost fields should be correct
    When I close the Style Pane

    
    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    
    
    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.5  Style Pane - Lifecycle Parameters
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @lifecycle
  Scenario Outline: 1.8.5 - Style Pane - Lifecycle Parameters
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
    When I navigate to the "Lifecycle Parameters" section in the Style Pane
    Then the Style Pane Lifecycle Parameters section should be visible
    Then the Style Pane Lifecycle Parameters fields should be correct
    When I close the Style Pane

    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    
    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.6  Style Pane - Store Ranging Parameters
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @store-ranging
  Scenario Outline: 1.8.6 - Style Pane - Store Ranging Parameters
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
    When I navigate to the "Store Ranging Parameters" section in the Style Pane
    Then the Style Pane Store Ranging Parameters section should be visible
    Then the Style Pane Store Ranging Parameters fields should be correct
    When I close the Style Pane

    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.7  Style Pane - Planning Parameters
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @planning
  Scenario Outline: 1.8.7 - Style Pane - Planning Parameters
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
    When I navigate to the "Planning Parameters" section in the Style Pane
    Then the Style Pane Planning Parameters section should be visible
    Then the Style Pane Planning Parameters fields should be correct
    When I close the Style Pane

    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

  
    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.8  Style Pane - Style Color Summary
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @color-summary
  Scenario Outline: 1.8.8 - Style Pane - Style Color Summary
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
    When I navigate to the "Style Color Summary" section in the Style Pane
    Then the Style Pane Style Color Summary section should be visible
    Then the Style Pane Style Color Summary metrics should be correct
    When I close the Style Pane

   
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.9  Style Pane - Style Summary
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @style-summary
  Scenario Outline: 1.8.9 - Style Pane - Style Summary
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
    When I navigate to the "Style Summary" section in the Style Pane
    Then the Style Pane Style Summary section should be visible
    Then the Style Pane Style Summary metrics should be correct
    When I close the Style Pane

    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    
    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.10  Style Pane - Other Attributes
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @other-attributes
  Scenario Outline: 1.8.10 - Style Pane - Other Attributes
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
    When I navigate to the "Other Attributes" section in the Style Pane
    Then the Style Pane Other Attributes section should be visible
    When I close the Style Pane

   
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

   
    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.8.11  Style Pane - Close Panel
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane @close-pane
  Scenario Outline: 1.8.11 - Style Pane - Close Panel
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
    When I close the Style Pane
    Then the Style Pane should be closed

    
    Examples: TRD
      | location | product     | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    
    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 |


  # ──────────────────────────────────────────────────────────────────────────────
  # TOP DOWN MODULE - PERFORMANCE
  # ──────────────────────────────────────────────────────────────────────────────
  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.1  Style Pane - Style Master Data Section
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @master-data
  Scenario Outline: 1.17.1 - Style Pane - Style Master Data Section
    Given I open the "Top Down" module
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
    And I navigate to "Grid View" in Style Review
    Then the Style Review view should display data accurately
    When I click a highlighted row in the Style Review Grid
    Then the Style Pane should be open
    Then the Style Pane should display style information
    When I navigate to the "Master Data" section in the Style Pane
    Then the Style Pane Master Data section should be visible
    Then the Style Pane fields should be read only
    When I close the Style Pane

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.2  Style Pane - Style Section
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @style-section
  Scenario Outline: 1.17.2 - Style Pane - Style Section
    Given I open the "Top Down" module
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
    When I navigate to the "Style" section in the Style Pane
    Then the Style Pane Style section should be visible
    When I close the Style Pane

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.3  Style Pane - Style Color Section
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @style-color-section
  Scenario Outline: 1.17.3 - Style Pane - Style Color Section
    Given I open the "Top Down" module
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
    Then the Style Pane should show style color swatches
    Then the Style Pane Style Color information should be correct
    Then the Style Pane should show a color image
    Then the Style Pane image field should be read only
    When I close the Style Pane

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.4  Style Pane - Price and Cost
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @price-cost
  Scenario Outline: 1.17.4 - Style Pane - Price and Cost
    Given I open the "Top Down" module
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
    When I navigate to the "Price and Cost" section in the Style Pane
    Then the Style Pane Price and Cost section should be visible
    Then the Style Pane Price and Cost fields should be correct
    When I close the Style Pane

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.5  Style Pane - Lifecycle Parameters
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @lifecycle
  Scenario Outline: 1.17.5 - Style Pane - Lifecycle Parameters
    Given I open the "Top Down" module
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
    When I navigate to the "Lifecycle Parameters" section in the Style Pane
    Then the Style Pane Lifecycle Parameters section should be visible
    Then the Style Pane Lifecycle Parameters fields should be correct
    When I close the Style Pane

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.6  Style Pane - Store Ranging Parameters
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @store-ranging
  Scenario Outline: 1.17.6 - Style Pane - Store Ranging Parameters
    Given I open the "Top Down" module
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
    When I navigate to the "Store Ranging Parameters" section in the Style Pane
    Then the Style Pane Store Ranging Parameters section should be visible
    Then the Style Pane Store Ranging Parameters fields should be correct
    When I close the Style Pane

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.7  Style Pane - Planning Parameters
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @planning
  Scenario Outline: 1.17.7 - Style Pane - Planning Parameters
    Given I open the "Top Down" module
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
    When I navigate to the "Planning Parameters" section in the Style Pane
    Then the Style Pane Planning Parameters section should be visible
    Then the Style Pane Planning Parameters fields should be correct
    When I close the Style Pane

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.8  Style Pane - Style Color Summary
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @color-summary
  Scenario Outline: 1.17.8 - Style Pane - Style Color Summary
    Given I open the "Top Down" module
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
    When I navigate to the "Style Color Summary" section in the Style Pane
    Then the Style Pane Style Color Summary section should be visible
    Then the Style Pane Style Color Summary metrics should be correct
    When I close the Style Pane

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.9  Style Pane - Style Summary
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @style-summary
  Scenario Outline: 1.17.9 - Style Pane - Style Summary
    Given I open the "Top Down" module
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
    When I navigate to the "Style Summary" section in the Style Pane
    Then the Style Pane Style Summary section should be visible
    Then the Style Pane Style Summary metrics should be correct
    When I close the Style Pane

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.10  Style Pane - Other Attributes
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @other-attributes
  Scenario Outline: 1.17.10 - Style Pane - Other Attributes
    Given I open the "Top Down" module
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
    When I navigate to the "Other Attributes" section in the Style Pane
    Then the Style Pane Other Attributes section should be visible
    When I close the Style Pane

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.17.11  Style Pane - Close Panel
  # ──────────────────────────────────────────────────────────────────────────────

  @style-pane-td @close-pane
  Scenario Outline: 1.17.11 - Style Pane - Close Panel
    Given I open the "Top Down" module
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
    When I close the Style Pane
    Then the Style Pane should be closed

    Examples: Belk
      | location | product     | startWeek | endWeek  |
      | Belk     | GP-10 ALL COATS | 2024-W26  | 2024-W30 |

    Examples: TRD
      | location | product         | startWeek | endWeek  |
      | Torrid   | 01. Total Brand | 2024-W26  | 2024-W30 |

    Examples: BDN
      | location               | product | startWeek | endWeek  |
      | Direct and Marketplace | Childrenswear | 2024-W30  | 2024-W36 |

    Examples: LOFT
      | location | product     | startWeek | endWeek  |
      | LOFT     | 22 Sweaters | 2025-W19  | 2025-W24 |
