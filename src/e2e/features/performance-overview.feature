Feature: Performance overview chart functionality
  
  As a User of the PD admin web app
  I want to be able to use performance overview chart
  So that I can view the graph and interact with it

  Background:
    Given I am logged in to PD admin app as "internal" user
    Then I see the PD main page

  @TC_011
  Scenario: TC_011_User can generate chart for last year
    Given User has applied particular filters to view the performance overview and table
    When User selects a "Last year" in the Select dates dropdown
    And User clicks on Apply button
    Then User can see that chart is generated based on the date selected in the dropdown
    
  @TC_012
  Scenario: TC_012_User can download chart
    Given User has applied particular filters to view the performance overview and table
    Then User downloads the chart as "png" and verifies the file

  @TC_013
  Scenario: TC_013_User can toggle dispatch visibility on the chart
    Given User has applied particular filters to view the performance overview and table
    And User clicks on the Dispatch chip in the chart
    Then Dispatch chip becomes inactive
    And The Dispatch dataset is hidden on the chart
    When User clicks on the Dispatch chip in the chart
    Then Dispatch chip becomes active
    And The Dispatch dataset is visible on the chart

  @TC_014
  Scenario: TC_014_User can see chart tooltip with correct data
    Given User has applied particular filters to view the performance overview and table
    Then User can see that chart is generated based on the date selected in the dropdown
    And The chart tooltip displays correct dispatch data

  @TC_015
  Scenario: TC_015_Data displayed in tooltip corresponds to the data contained in the chart
    Given User has applied particular filters to view the performance overview and table
    Then User can see that chart is generated based on the date selected in the dropdown
    And Tooltip data matches the data from the chart

  @TC_016
  Scenario: TC_016_User see empty overview section when selected time period has no dispatches
    When User selects the "primary" organization in the Organization dropdown
    And User selects the "primary" site in the Sites dropdown
    And User clicks on Apply button
    And User selects time period with no dispatches
    Then User can see empty overview section with corresponding message
    And The overview Download button is disabled

  @TC_017
  Scenario: TC_017_Chart chips do not change until new filters are applied
    Given User has applied particular filters to view the performance overview and table
    When User looks for the performance table row containing the expected test data
    Then User can see that chart is generated based on the date selected in the dropdown
    When User unselects a "primary" in the Sites dropdown
    And User selects the "secondary" site in the Sites dropdown
    Then The "Apply" button is "enabled"
    And The chart chips show only the "primary" site

  @TC_018
  Scenario: TC_018_Chart chips are updated after new site filter is applied
    Given User has applied particular filters to view the performance overview and table
    When User unselects a "primary" in the Sites dropdown
    And User selects the "secondary" site in the Sites dropdown
    And User clicks on Apply button
    Then The "Apply" button is "disabled"
    And The chart chips show only the "secondary" site

  @TC_019
  Scenario: TC_019_Chart data is updated after new dates filter is applied
    Given User has applied particular filters to view the performance overview and table
    When User selects a "Last month" in the Select dates dropdown
    And User clicks on Apply button
    Then The "Apply" button is "disabled"
    And The chart data points are within the selected dates range

  @TC_020
  Scenario: TC_020_Chart date range does not change until new filters are applied
    Given User has applied particular filters to view the performance overview and table
    When User looks for the performance table row containing the expected test data
    Then User can see that chart is generated based on the date selected in the dropdown
    When User selects a "Last month" in the Select dates dropdown
    Then The "Apply" button is "enabled"
    And The chart date range still matches the previously applied dates

  @TC_021
  Scenario: TC_021_User can open the event details by clicking a bar on the chart
    Given User has applied particular filters to view the performance overview and table
    When User clicks the tallest bar of the "primary" site on the chart
    Then All chart header fields should be visible
    And The performance details page shows the clicked chart event
  
  @TC_022
  Scenario: TC_022_Chart becomes empty when its only dispatch is hidden and restores when shown again
    When User selects the "primary" organization in the Organization dropdown
    And User selects the "primary" site in the Sites dropdown
    And User selects the test custom date in the date picker
    And User clicks on Apply button
    Then The chart shows 1 visible dispatch
    When User hovers over the "primary" site dispatch on the chart
    Then The chart tooltip is visible
    When User clicks on the Dispatch chip in the chart
    Then Dispatch chip becomes inactive
    And The chart shows 0 visible dispatches
    When User hovers over the previously hovered dispatch position on the chart
    Then The chart tooltip is not visible
    When User clicks on the Dispatch chip in the chart
    Then Dispatch chip becomes active
    And The chart shows 1 visible dispatch
    When User hovers over the "primary" site dispatch on the chart
    Then The chart tooltip is visible
