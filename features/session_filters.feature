Feature: Session Filters

  # ──────────────────────────────────────────────────────────────────────────────
  # 1.9.1  Session Filters Across all Views
  # ──────────────────────────────────────────────────────────────────────────────

  @session-filters @filters @smoke
  Scenario Outline: 1.9.1 - Session Filters - Across all Views
    Given I open the "Bottom Up" module
    And I select "<location>" as Location
    And I select "<product>" as Product
    And I open the Hindsighting period date picker
    And I select fiscal week "<startWeek>" to "<endWeek>"
    And I submit the form
    When I navigate to Style Color Review
    And I navigate to "Grid View" in Style Color Review
    Then the Style Color Review view should display data accurately
    When I open Session Filters
    Then the Session Filters popover should appear
    When I select "<prodValues>" from the "<prodSubFilter>" filter under "Product"
    And I submit the Session Filters
    Then the view reloads with the selected filter values
    When I open Session Filters
    And I deselect "<prodValues>" from the "<prodSubFilter>" filter under "Product"
    And I submit the Session Filters
    Then the view reloads with the selected filter values
    When I open Session Filters
    And I select "<locValues>" from the "<locSubFilter>" filter under "Location"
    And I submit the Session Filters
    Then the view reloads with the selected filter values
    When I open Session Filters
    And I select "<prodValues>" from the "<prodSubFilter>" filter under "Product"
    And I select "<locValues>" from the "<locSubFilter>" filter under "Location"
    And I submit the Session Filters
    Then the view reloads with the selected filter values
    When I open Session Filters
    And I click "Select All" in the "<prodSubFilter>" sub-filter under "Product"
    And I submit the Session Filters
    Then the view reloads with the selected filter values
    When I open Session Filters
    And I deselect "<prodValues>" from the "<prodSubFilter>" filter under "Product"
    And I submit the Session Filters
    Then the view reloads with the selected filter values
    When I open Session Filters
    And I clear the Session Filters
    Then the view reloads with the selected filter values
    When I open Session Filters
    And I select "<prodValues>" from the "<prodSubFilter>" filter under "Product"
    And I submit the Session Filters
    When I change the Hindsighting scope to fiscal week "<altStartWeek>" to "<altEndWeek>"
    Then the Session Filter selections remain applied
    When I open Session Filters
    And I select "<prodValues>" from the "<prodSubFilter>" filter under "Product"
    And I submit the Session Filters
    When I change the Department scope to "<altProduct>"
    Then the Session Filters are reset to default
    When I open Session Filters
    And I select "<prodValues>" from the "<prodSubFilter>" filter under "Product"
    And I submit the Session Filters
    When I log out of the application
    And I log back in to the application
    And I click the blue toaster to restore the previous session
    Then the Session Filter selections remain applied
    When I open Session Filters
    And I select "<prodValues>" from the "<prodSubFilter>" filter under "Product"
    And I submit the Session Filters
    When I log out of the application
    And I log back in to the application
    And I open the "Bottom Up" module
    And I navigate to Style Color Review
    And I navigate to "Grid View" in Style Color Review
    Then the Session Filter selections remain applied
    When I open Session Filters
    And I close the Session Filters popover with the x button
    Then the Session Filters popover is closed

    
    Examples: TRD
      | location | product     | startWeek | endWeek  | prodSubFilter | prodValues | locSubFilter | locValues | altStartWeek | altEndWeek | altProduct |
      | Torrid   | 048. Wovens | 2024-W30  | 2024-W36 | Price Status  | OOL        | str capacity | High      | 2024-W32     | 2024-W38   | 050. Graphics |

    
    # Examples: BDN
    #   | location               | product | startWeek | endWeek  | prodSubFilter | prodValues    | locSubFilter | locValues | altStartWeek | altEndWeek | altProduct |
    #   | Direct and Marketplace | Girls   | 2024-W30  | 2024-W36 | Category      | Girls bottoms | channel      | Direct    | 2024-W32     | 2024-W38   | Baby       |
