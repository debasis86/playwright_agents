# Zepto Web App Test Plan

## Application Overview

This test plan covers the core user journeys and edge cases for Zepto's online grocery delivery web application. It includes navigation, product search, cart operations, authentication, and footer links, ensuring robust coverage for both functional and negative scenarios.

## Test Scenarios

### 1. Homepage & Navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Homepage Loads Successfully

**File:** `tests/homepage-loads.spec.ts`

**Steps:**
  1. Navigate to https://www.zepto.com/
  2. Verify the homepage title and main banner are visible
  3. Check presence of navigation buttons: All, Cafe, Home, Toys, Fresh, Electronics, Mobiles, Beauty, Fashion

**Expected Results:**
  - Homepage loads without errors
  - Title matches expected
  - Navigation buttons are present

#### 1.2. Footer Links Navigation

**File:** `tests/footer-links.spec.ts`

**Steps:**
  1. Scroll to the footer
  2. Click each footer link: Home, Delivery Areas, Careers, Customer Support, Press, Mojo Blog, Privacy Policy, Terms of Use, Responsible Disclosure Policy, Sell on Zepto, Deliver with Zepto, Franchise with Zepto
  3. Verify each link opens the correct page or external site

**Expected Results:**
  - Each footer link navigates to the correct destination

### 2. Product Search & Categories

**Seed:** `tests/seed.spec.ts`

#### 2.1. Search for Product

**File:** `tests/search-product.spec.ts`

**Steps:**
  1. Click on 'Search for products'
  2. Type a product name (e.g., 'apple juice')
  3. Verify search suggestions appear
  4. Select a suggestion and verify product results page loads

**Expected Results:**
  - Search suggestions appear
  - Product results page loads for selected item

#### 2.2. Browse Categories

**File:** `tests/browse-categories.spec.ts`

**Steps:**
  1. Locate category list in footer or main navigation
  2. Click on a category (e.g., 'Fruits & Vegetables')
  3. Verify category page loads and displays products

**Expected Results:**
  - Category page loads
  - Products for selected category are displayed

### 3. Cart Operations

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add Product to Cart

**File:** `tests/add-to-cart.spec.ts`

**Steps:**
  1. Search for a product
  2. Select a product from results
  3. Click 'Add to Cart'
  4. Open cart and verify product is listed

**Expected Results:**
  - Product is added to cart and visible in cart

#### 3.2. Remove Product from Cart

**File:** `tests/remove-from-cart.spec.ts`

**Steps:**
  1. Add a product to cart
  2. Open cart
  3. Remove product from cart
  4. Verify cart is empty

**Expected Results:**
  - Product is removed and cart is empty

#### 3.3. Cart Empty State

**File:** `tests/cart-empty-state.spec.ts`

**Steps:**
  1. Open cart without adding any products
  2. Verify 'Your cart is empty' message is displayed

**Expected Results:**
  - Empty cart message is shown

### 4. Authentication

**Seed:** `tests/seed.spec.ts`

#### 4.1. Login Flow - Happy Path

**File:** `tests/login-happy.spec.ts`

**Steps:**
  1. Click 'login' button
  2. Enter valid credentials
  3. Submit login form
  4. Verify user is logged in and redirected appropriately

**Expected Results:**
  - User is logged in and redirected

#### 4.2. Login Flow - Invalid Credentials

**File:** `tests/login-invalid.spec.ts`

**Steps:**
  1. Click 'login' button
  2. Enter invalid credentials
  3. Submit login form
  4. Verify error message is displayed

**Expected Results:**
  - Error message for invalid credentials is shown

### 5. Accessibility & Error Handling

**Seed:** `tests/seed.spec.ts`

#### 5.1. Accessibility Checks

**File:** `tests/accessibility.spec.ts`

**Steps:**
  1. Verify all images have alt text
  2. Check tab navigation order
  3. Ensure buttons and links are accessible via keyboard

**Expected Results:**
  - All images have alt text
  - Tab order is logical
  - Buttons/links are keyboard accessible

#### 5.2. 404 Error Page

**File:** `tests/404-error.spec.ts`

**Steps:**
  1. Navigate to a non-existent URL (e.g., https://www.zepto.com/nonexistent)
  2. Verify 404 error page is displayed

**Expected Results:**
  - 404 error page is shown
