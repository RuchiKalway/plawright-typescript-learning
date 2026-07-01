import { test, expect, Page } from '@playwright/test';

// Test suite for Login functionality
test.describe('Login Functionality Tests', () => {
  
  // Base URL - update this with your application URL
  const BASE_URL = 'https://example.com'; // Change to your app URL

  // Test 1: Successful login with valid credentials
  test('TC_001: Should login successfully with valid credentials', async ({ page }: { page: Page }) => {
    // Navigate to login page
    await page.goto(`${BASE_URL}/login`);

    // Wait for login form to load
    await page.waitForSelector('input[id="email"]');

    // Enter valid email
    await page.fill('input[id="email"]', 'testuser@example.com');

    // Enter valid password
    await page.fill('input[id="password"]', 'Password@123');

    // Click login button
    await page.click('button[type="submit"]');

    // Verify redirect to dashboard/home page
    await page.waitForNavigation();
    await expect(page).toHaveURL(`${BASE_URL}/dashboard`);

    // Verify welcome message or user name is displayed
    await expect(page.locator('text=Welcome')).toBeVisible();
  });

  // Test 2: Login with invalid email
  test('TC_002: Should display error for invalid email', async ({ page }: { page: Page }) => {
    await page.goto(`${BASE_URL}/login`);

    await page.waitForSelector('input[id="email"]');

    // Enter invalid email
    await page.fill('input[id="email"]', 'invalidemail');

    await page.fill('input[id="password"]', 'Password@123');

    // Click login button
    await page.click('button[type="submit"]');

    // Verify error message appears
    await expect(page.locator('text=Invalid email format')).toBeVisible();
  });

  // Test 3: Login with incorrect password
  test('TC_003: Should display error for incorrect password', async ({ page }: { page: Page }) => {
    await page.goto(`${BASE_URL}/login`);

    await page.waitForSelector('input[id="email"]');

    await page.fill('input[id="email"]', 'testuser@example.com');

    // Enter incorrect password
    await page.fill('input[id="password"]', 'WrongPassword@123');

    await page.click('button[type="submit"]');

    // Verify error message appears
    await expect(page.locator('text=Invalid credentials')).toBeVisible();
  });

  // Test 4: Login with empty email field
  test('TC_004: Should display error when email field is empty', async ({ page }: { page: Page }) => {
    await page.goto(`${BASE_URL}/login`);

    await page.waitForSelector('input[id="email"]');

    // Leave email empty
    await page.fill('input[id="password"]', 'Password@123');

    await page.click('button[type="submit"]');

    // Verify error message for empty email
    await expect(page.locator('text=Email is required')).toBeVisible();
  });

  // Test 5: Login with empty password field
  test('TC_005: Should display error when password field is empty', async ({ page }: { page: Page }) => {
    await page.goto(`${BASE_URL}/login`);

    await page.waitForSelector('input[id="email"]');

    await page.fill('input[id="email"]', 'testuser@example.com');

    // Leave password empty
    await page.click('button[type="submit"]');

    // Verify error message for empty password
    await expect(page.locator('text=Password is required')).toBeVisible();
  });

  // Test 6: Remember me functionality
  test('TC_006: Should save email when remember me is checked', async ({ page }: { page: Page }) => {
    await page.goto(`${BASE_URL}/login`);

    await page.waitForSelector('input[id="email"]');

    await page.fill('input[id="email"]', 'testuser@example.com');

    // Check the remember me checkbox
    await page.check('input[id="rememberMe"]');

    // Verify checkbox is checked
    await expect(page.locator('input[id="rememberMe"]')).toBeChecked();
  });

  // Test 7: Logout functionality
  test('TC_007: Should logout successfully', async ({ page }: { page: Page }) => {
    await page.goto(`${BASE_URL}/login`);

    await page.waitForSelector('input[id="email"]');

    // Login first
    await page.fill('input[id="email"]', 'testuser@example.com');
    await page.fill('input[id="password"]', 'Password@123');
    await page.click('button[type="submit"]');

    // Wait for dashboard to load
    await page.waitForNavigation();

    // Click logout button
    await page.click('button[id="logout"]');

    // Verify redirect to login page
    await page.waitForNavigation();
    await expect(page).toHaveURL(`${BASE_URL}/login`);
  });

  // Test 8: Forgot password link navigation
  test('TC_008: Should navigate to forgot password page', async ({ page }: { page: Page }) => {
    await page.goto(`${BASE_URL}/login`);

    // Click forgot password link
    await page.click('a:has-text("Forgot password?")');

    // Verify navigation to forgot password page
    await expect(page).toHaveURL(`${BASE_URL}/forgot-password`);
  });

  // Test 9: Sign up link navigation
  test('TC_009: Should navigate to sign up page', async ({ page }: { page: Page }) => {
    await page.goto(`${BASE_URL}/login`);

    // Click sign up link
    await page.click('a:has-text("Sign up")');

    // Verify navigation to sign up page
    await expect(page).toHaveURL(`${BASE_URL}/signup`);
  });

  // Test 10: Password visibility toggle
  test('TC_010: Should toggle password visibility', async ({ page }: { page: Page }) => {
    await page.goto(`${BASE_URL}/login`);

    const passwordField = page.locator('input[id="password"]');

    // Verify initial type is password
    await expect(passwordField).toHaveAttribute('type', 'password');

    // Click show/hide password button
    await page.click('button[id="togglePassword"]');

    // Verify type changed to text
    await expect(passwordField).toHaveAttribute('type', 'text');
  });
});
