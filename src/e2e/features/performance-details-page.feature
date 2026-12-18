Feature: Performance details page functionality
  
  As a User of the PD admin web app
  I want to be able to use the performance details page
  So that I can view the details page and interact with its chart

  Background:
    Given I am logged in to PD admin app as "internal" user
    Then I see the PD main page

  @TC_038
  Scenario: TC_038_Verify chart header information on Performance Details page
    Given User navigates to the Performance Details page
    Then All chart header fields should be visible
    And The performance details chart header should match the expected event data

  @TC_039
  Scenario: TC_039_Verify chart chips presence and default colors
    Given User navigates to the Performance Details page
    Then The performance details chart should display all expected chips with correct colors

  @TC_040
  Scenario: TC_040_Verify individual chip toggle functionality
    Given User navigates to the Performance Details page
    Then User can successfully toggle each chart chip individually

  @TC_041
  Scenario: TC_041_Verify multiple chips toggle independently
    Given User navigates to the Performance Details page
    When User clicks all expected chart chips
    Then All expected chart chips should be inactive
    And All expected chart series should be hidden on the chart
    When User clicks all expected chart chips
    Then All expected chart chips should be active
    And All expected chart series should be visible on the chart
  
  @TC_042
  Scenario: TC_042_User can return from the Details page to main page
    Given User navigates to the Performance Details page
    When User switch tab on Past Dispatches in breadcrumbs
    Then I see the PD main page
    And Chart is loaded
    And Performance details table is loaded

  @TC_043
  Scenario: TC_043_Verify chart use correct date for intervals 
    Given User navigates to the Performance Details page
    Then All chart header fields should be visible
    And The performance details chart header should match the expected event data
    And All interval chart data points match the displayed date

  @TC_044
  Scenario: TC_044_Result banner corresponds to the SUCCESS event performance
    Given User has applied particular filters with the "Last 8 years" period to view the performance overview and table
    When User opens an event with "SUCCESS" performance result from the table
    Then The result banner reflects the "SUCCESS" event performance

  @TC_045
  Scenario: TC_045_Result banner corresponds to the WARNING event performance
    Given User has applied particular filters with the "Last 8 years" period to view the performance overview and table
    When User opens an event with "WARNING" performance result from the table
    Then The result banner reflects the "WARNING" event performance

  @TC_046
  Scenario: TC_046_Result banner corresponds to the ERROR event performance
    Given User has applied particular filters to view the performance overview and table
    When User opens an event with "ERROR" performance result from the table
    Then The result banner reflects the "ERROR" event performance

  @TC_047
  Scenario: TC_047_User can open the event details via the row chevron
    Given User has applied particular filters to view the performance overview and table
    When User opens the expected test event via the row chevron
    Then All chart header fields should be visible
    And The performance details chart header should match the expected event data

  @TC_048
  Scenario: TC_048_Event duration corresponds to the event time range in the chart header
    Given User navigates to the Performance Details page
    Then All chart header fields should be visible
    And The event duration matches the time range in the chart header

  @TC_049
  Scenario: TC_049_Interval chart tooltip shows the time and values of the hovered interval
    Given User navigates to the Performance Details page
    When User hovers over the middle point of the interval chart
    Then The interval chart tooltip shows the time and values of the hovered interval

  @TC_050
  Scenario: TC_050_Interval chart shades only the time outside of the dispatch period
    Given User navigates to the Performance Details page
    Then The interval chart shades only the time outside of the dispatch period
  