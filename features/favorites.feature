Feature: Favorites Functionality

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.10.1  Favorites - Functionality (Collection View)
  # ──────────────────────────────────────────────────────────────────────────────

  @favorites @favorites-functionality
  Scenario Outline: 1.10.1 - Favorites - Functionality
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Collection View" in Style Color Review
    Then the Style Color Review view should display data accurately
    When I change the Collection View Sort By to "<sortBy>"
    And I open the Favorites menu
    And I select "Save new Favorite" from the Favorites menu
    Then the Save Favorite dialog should appear
    When I enter the Favorite name "<favName>"
    And I save the Favorite
    Then the Favorite is saved successfully
    When I open the Favorites menu
    Then "<favName>" is listed in the Favorites menu
    And I close the Favorites menu
    When I navigate to "Canvas View" in Style Color Review
    And I navigate to "Collection View" in Style Color Review
    Then the "<favName>" Favorite is still selected
    When I open the Favorites menu
    And I select Default View from the Favorites menu
    Then the view returns to the default configuration
    When I open the Favorites menu
    And I select "Save new Favorite" from the Favorites menu
    And I enter the Favorite name "<deleteFavName>"
    And I save the Favorite
    Then the Favorite is saved successfully
    When I open the Favorites menu
    And I delete the Favorite named "<deleteFavName>"
    Then a confirmation dialog should appear
    When I confirm the Favorite deletion
    When I open the Favorites menu
    Then "<deleteFavName>" is not listed in the Favorites menu
    And I close the Favorites menu

    @trd
    Examples: TRD
      | location | product     | startWeek | endWeek  | sortBy     | favName     | deleteFavName |
      | Torrid   | 048. Wovens | 2024-W30  | 2024-W36 | Unit Sales | CV-Test-Fav | CV-Delete-Fav |

    @bd
    Examples: BDN
      | location               | product | startWeek | endWeek  | sortBy | favName        | deleteFavName    |
      | Direct and Marketplace | Boys    | 2025-W24  | 2025-W27 | Sis R  | CV-Test-Fav-BD | CV-Delete-Fav-BD |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.10.2  Favorites - Negative Tests (Canvas View)
  # ──────────────────────────────────────────────────────────────────────────────

  @smoke @favorites @favorites-negative
  Scenario Outline: 1.10.2 - Favorites - Negative Tests
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Canvas View" in Style Color Review
    Then the Style Color Review view should display data accurately
    When I open Session Filters
    And I select a value in the "Product" session filter
    And I submit the Session Filters
    Then the view reloads with the selected filter values
    When I delete all existing favorites
    And I open the Favorites menu
    And I select "Save new Favorite" from the Favorites menu
    And I enter the Favorite name "<filterFavName>"
    And I save the Favorite
    Then the Favorite is saved successfully
    When I open Session Filters
    And I remove all Session Filters
    Then the view reloads with the selected filter values
    When I open the Favorites menu
    And I select "<filterFavName>" from the Favorites menu
    Then the "<filterFavName>" Favorite is still selected
    And the Session Filter should not be restored by the Favorite
    When I select the Flow Status "<flowStatus>"
    Then the view reloads with the selected filter values
    When I open the Favorites menu
    And I select "Save new Favorite" from the Favorites menu
    And I enter the Favorite name "<flowFavName>"
    And I save the Favorite
    Then the Favorite is saved successfully
    When I deselect the Flow Status "<flowStatus>"
    Then the view reloads with the selected filter values
    When I open the Favorites menu
    And I select "<flowFavName>" from the Favorites menu
    Then the "<flowFavName>" Favorite is still selected
    And the Flow Status "<flowStatus>" should not be restored by the Favorite
    When I open the Favorites menu
    And I select Default View from the Favorites menu
    Then the view returns to the default configuration

    @trd
    Examples: TRD
      | location | product     | startWeek | endWeek  | filterFavName      | flowStatus | flowFavName        |
      | Torrid   | 048. Wovens | 2024-W30  | 2024-W36 | Filter-Product-Fav | New        | FlowStatus-New-Fav |

    @bd
    Examples: BDN
      | location               | product | startWeek | endWeek  | filterFavName      | flowStatus | flowFavName           |
      | Direct and Marketplace | Boys    | 2025-W24  | 2025-W27 | Filter-Product-Fav | Launch     | FlowStatus-Launch-Fav |

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.10.3  Favorites - Limit Five (Collection View)
  # ──────────────────────────────────────────────────────────────────────────────

  @favorites @favorites-limit
  Scenario Outline: 1.10.3 - Favorites - Limit Five
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Collection View" in Style Color Review
    Then the Style Color Review view should display data accurately
    When I delete all existing favorites
    When I save a new Favorite named "<fav1>"
    And I save a new Favorite named "<fav2>"
    And I save a new Favorite named "<fav3>"
    And I save a new Favorite named "<fav4>"
    And I save a new Favorite named "<fav5>"
    When I open the Favorites menu
    Then five Favorites are saved and available for selection
    And I close the Favorites menu
    When I open the Favorites menu
    Then "Save new Favorite" is not available in the Favorites menu
    When I delete the Favorite named "<fav5>"
    Then a confirmation dialog should appear
    When I confirm the Favorite deletion
    When I open the Favorites menu
    Then "Save new Favorite" is available again in the Favorites menu
    And I close the Favorites menu

    @trd
    Examples: TRD
      | location | product     | startWeek | endWeek  | fav1        | fav2        | fav3        | fav4        | fav5        |
      | Torrid   | 048. Wovens | 2024-W30  | 2024-W36 | Limit-Fav-1 | Limit-Fav-2 | Limit-Fav-3 | Limit-Fav-4 | Limit-Fav-5 |

    @bd
    Examples: BDN
      | location               | product | startWeek | endWeek  | fav1        | fav2        | fav3        | fav4        | fav5        |
      | Direct and Marketplace | Boys    | 2025-W24  | 2025-W27 | Limit-Fav-1 | Limit-Fav-2 | Limit-Fav-3 | Limit-Fav-4 | Limit-Fav-5 |
