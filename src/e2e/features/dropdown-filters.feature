Feature: Dropdown filters functionality
  
  As a User of the PD website
  I want to be able to use and reset filters
  So that I can select different options in dropdowns to display the information I want

  Background:
    Given I am logged in to PD admin app as "internal" user
    Then I see the PD main page

  @TC_001
  Scenario: TC_001_Initial display of filters after selecting an Organization
    When User selects the "primary" organization in the Organization dropdown
    Then The selected value is displayed in the Organization dropdown
    And The "Sites" dropdown is visible
    And The "Select dates" dropdown is visible
    And The "Reset filters" button is visible
    And The "Reset filters" button is "enabled"
    And The "Apply" button is visible
    And The "Apply" button is "enabled"

  @TC_002
  Scenario: TC_002_Visual state of the Organization dropdown updates upon selection
    When User clicks on the "Organization" dropdown
    Then The "Organization" dropdown accordion icon points upwards
    When User selects the "primary" organization in the Organization dropdown
    Then The "Organization" dropdown closes
    And The "Organization" dropdown accordion icon points downwards
    When User clicks on the "Organization" dropdown
    Then A check mark icon is displayed next to the selected organization

  @TC_003
  Scenario: TC_003_Visual state of the Sites dropdown updates upon selection
    When User selects the "primary" organization in the Organization dropdown
    And User clicks on the "Sites" dropdown
    Then The "Sites" dropdown accordion icon points upwards
    When User selects the "primary" site in the Sites dropdown
    Then A check icon next to the selected site is marked as checked 
    When User clicks outside the Sites dropdown
    Then The "Sites" dropdown closes
    And The "Sites" dropdown accordion icon points downwards

  @TC_004
  Scenario: TC_004_User can select options in filters
    When User selects the "primary" organization in the Organization dropdown
    And User selects the "primary" site in the Sites dropdown
    And User selects a "Last month" in the Select dates dropdown
    Then All selected options are correctly displayed in their dropdowns

  @TC_005
  Scenario: TC_005_User can reset filters to their default values
    When User selects the "primary" organization in the Organization dropdown
    And User selects the "primary" site in the Sites dropdown
    And User selects a "Last month" in the Select dates dropdown
    And User clicks on the Reset filters button
    Then All filter dropdowns should be reset to their default values

  @TC_006
  Scenario: TC_006_User can select period in date picker
    When User selects the "primary" organization in the Organization dropdown
    And User selects the "primary" site in the Sites dropdown
    And User selects the test custom date in the date picker
    Then All selected options are correctly displayed in their dropdowns

  @TC_007
  Scenario: TC_007_Apply button stays disabled until the custom period is complete
    When User selects the "primary" organization in the Organization dropdown
    And User selects the "primary" site in the Sites dropdown
    Then The "Apply" button is "enabled"
    When User selects a "Custom period" in the Select dates dropdown
    Then The "Apply" button is "disabled"
    When User enters the test custom date as the start date in the date picker
    Then The "Apply" button is "disabled"
    When User enters the test custom date as the end date in the date picker
    Then The "Apply" button is "enabled"

  @TC_008
  Scenario: TC_008_Reset filters restores the default period after a custom period
    When User selects the "primary" organization in the Organization dropdown
    And User selects the "primary" site in the Sites dropdown
    And User selects the test custom date in the date picker
    And User clicks on the Reset filters button
    Then All filter dropdowns should be reset to their default values
    And The "Last 3 months" period is selected in the Select dates dropdown

  @TC_009
  Scenario: TC_009_Organization dropdown search ignores case and handles no matches
    When User clicks on the "Organization" dropdown
    And User types the "primary" organization name in lower case into the Organization search
    Then Only Organization options matching the search are shown
    When User types "no-such-organization" into the Organization search
    Then Only the selected organization remains in the Organization dropdown
    When User clears the Organization search
    Then All Organization options are shown again

  @TC_010
  Scenario: TC_010_The state of the Apply button correctly responds to changes in filters
    When User selects the "primary" organization in the Organization dropdown
    And User selects the "primary" site in the Sites dropdown
    And User clicks on Apply button
    Then The "Apply" button is "disabled"
    When User selects the "secondary" site in the Sites dropdown
    Then The "secondary" is displayed in the Sites dropdown text
    And The Sites dropdown amount tag matches the number of selected options
    And The "Apply" button is "enabled"
    When User unselects a "secondary" in the Sites dropdown
    Then The Sites dropdown amount tag is not visible
    And The "Apply" button is "disabled"