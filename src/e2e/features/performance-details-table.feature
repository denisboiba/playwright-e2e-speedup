Feature: Performance details table functionality
  
  As a User of the PD admin web app
  I want to be able to use the performance overview section
  So that I can view the details table and interact with it

  Background:
    Given I am logged in to PD admin app as "internal" user
    Then I see the PD main page

  @TC_023
  Scenario: TC_023_User can download the performance table
    Given User has applied particular filters to view the performance overview and table
    Then User downloads the table as csv and verifies file name and format

  @TC_024
  Scenario: TC_024_User can sort the table by all available columns
    Given User has applied particular filters to view the performance overview and table
    Then All table columns can be sorted in ascending and descending orders

  @TC_025
  Scenario: TC_025_User can change the number of items displayed per page
    Given User has applied particular filters to view the performance overview and table
    Then The table correctly updates the number of displayed rows for all pagination options
  
  @TC_026
  Scenario: TC_026_Verify row content by searching for expected test data
    Given User has applied particular filters to view the performance overview and table
    When User looks for the performance table row containing the expected test data
    Then The row should contain the correct data for the selected environment
  
  @TC_027
  Scenario: TC_027_Previous button is disabled on the first page of the table
    Given User has applied particular filters to view the performance overview and table
    Then The "Previous" pagination button is disabled
    When User clicks the "Next" pagination button
    Then The "Previous" pagination button becomes enabled

  @TC_028
  Scenario: TC_028_Next button is disabled on the last page of the table
    Given User has applied particular filters to view the performance overview and table
    When User navigates to the last page of the table
    Then The "Next" pagination button is disabled
    When User clicks the "Previous" pagination button
    Then The "Next" pagination button becomes enabled

  @TC_029
  Scenario: TC_029_Verify exact boundaries for ellipsis visibility near the first page
    Given User has applied particular filters to view the performance overview and table
    Then The pagination correctly updates ellipsis visibility near the "first" page

  @TC_030
  Scenario: TC_030_Verify exact boundaries for ellipsis visibility near the last page
    Given User has applied particular filters to view the performance overview and table
    Then The pagination correctly updates ellipsis visibility near the "last" page
  

  @TC_031
  Scenario: TC_031_User see empty details section when selected time period has no dispatches
    When User selects the "primary" organization in the Organization dropdown
    And User selects the "primary" site in the Sites dropdown
    And User selects time period with no dispatches
    And User clicks on Apply button
    Then User can see empty details section with corresponding message
    And The table Download button is disabled

  @TC_032
  Scenario: TC_032_Table rows do not change until new site filter is applied
    Given User has applied particular filters to view the performance overview and table
    When User looks for the performance table row containing the expected test data
    And User unselects a "primary" in the Sites dropdown
    And User selects the "secondary" site in the Sites dropdown
    Then The "Apply" button is "enabled"
    And The table rows belong to the "primary" site

  @TC_033
  Scenario: TC_033_Table rows do not change until new dates filter is applied
    Given User has applied particular filters to view the performance overview and table
    When User looks for the performance table row containing the expected test data
    And User selects a "Last month" in the Select dates dropdown
    Then The "Apply" button is "enabled"
    And The table still contains the previously found row

  @TC_034
  Scenario: TC_034_Table rows are updated after new site filter is applied
    Given User has applied particular filters to view the performance overview and table
    When User unselects a "primary" in the Sites dropdown
    And User selects the "secondary" site in the Sites dropdown
    And User clicks on Apply button
    Then The "Apply" button is "disabled"
    And The table rows belong to the "secondary" site

  @TC_035
  Scenario: TC_035_Table rows are updated after new dates filter is applied
    Given User has applied particular filters to view the performance overview and table
    When User selects a "Last month" in the Select dates dropdown
    And User clicks on Apply button
    Then The "Apply" button is "disabled"
    And The table event dates are within the selected dates range
  
  @TC_036
  Scenario: TC_036_Table rows are sorted by event date and site by default
    Given User has applied particular filters to view the performance overview and table
    Then The table rows are sorted by Event Date descending and then by Site ascending

  #@TC_037
  #Scenario: TC_037_Downloaded CSV matches the performance details table
   # Given User has applied particular filters to view the performance overview and table
   # When User downloads the performance table as csv
   # Then The CSV header contains the translated table column names
   # And The CSV contains as many data rows as the table total