Feature: Cart Operations

  Scenario: Add Product to Cart
    Given I am on the Zepto homepage
    When I search for a product and add it to the cart
    And I open the cart
    Then I should see a login prompt

  Scenario: Remove Product from Cart
    Given I am on the Zepto homepage
    When I search for a product and add it to the cart
    And I open the cart
    # And I remove the product from the cart
    # Then the cart should be empty

  Scenario: Cart Empty State
    Given I am on the Zepto homepage
    When I open the cart
    Then I should see the cart empty message
