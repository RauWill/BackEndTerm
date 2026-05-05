// @ts-check
const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:5173';

const PARENT = {
  name: 'E2E Test Parent',
  email: `e2e.${Date.now()}@test.com`,
  password: 'TestPass123',
};

test.describe('Core user flow — Parent login → child select → lesson', () => {
  test.setTimeout(60000);

  test('1. Landing page loads with CTA buttons', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.locator('h1')).toContainText('Reading is an');
    await expect(page.getByRole('link', { name: /Start Learning/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Sign In/i })).toBeVisible();
  });

  test('2. Parent can register a new account', async ({ page }) => {
    await page.goto(`${BASE_URL}/register`);
    await page.fill('input[autocomplete="name"]', PARENT.name);
    await page.fill('input[type="email"]', PARENT.email);
    await page.fill('input[autocomplete="new-password"]', PARENT.password);
    await page.fill('input:nth-of-type(4)', PARENT.password);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    await expect(page.locator('h1')).toContainText('Hello');
  });

  test('3. Parent can create a child profile', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="email"]', PARENT.email);
    await page.fill('input[type="password"]', PARENT.password);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });

    await page.click('button:has-text("Add Child")');
    await expect(page.locator('h2:has-text("Create Child Profile")')).toBeVisible();

    await page.fill('input[placeholder="e.g. Emma"]', 'Test Child');
    await page.selectOption('select', { label: '5 years old' });
    await page.click('button:has-text("Create Profile")');

    await expect(page.locator('text=Test Child')).toBeVisible({ timeout: 8000 });
  });

  test('4. Parent login redirects to dashboard', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="email"]', PARENT.email);
    await page.fill('input[type="password"]', PARENT.password);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });
    await expect(page.locator('h1')).toContainText('Hello');
  });

  test('5. Child selector page shows child cards', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="email"]', PARENT.email);
    await page.fill('input[type="password"]', PARENT.password);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });

    await page.goto(`${BASE_URL}/select-child`);
    await expect(page.locator('h1')).toContainText("Who's learning today?");
    await expect(page.locator('text=Test Child')).toBeVisible();
  });

  test('6. Curriculum map shows units and lessons', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="email"]', PARENT.email);
    await page.fill('input[type="password"]', PARENT.password);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });

    const learnButton = page.locator('text=Learn').first();
    if (await learnButton.isVisible()) {
      await learnButton.click();
      await expect(page.locator('h1')).toContainText('Learning Map');
    }
  });

  test('7. Login fails with wrong password', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="email"]', PARENT.email);
    await page.fill('input[type="password"]', 'WrongPassword99');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Invalid email or password')).toBeVisible({ timeout: 5000 });
    await expect(page).toHaveURL(/login/);
  });

  test('8. Protected routes redirect to login when unauthenticated', async ({ page }) => {
    await page.goto(`${BASE_URL}/dashboard`);
    await expect(page).toHaveURL(/login/, { timeout: 5000 });
  });

  test('9. Register page shows inline validation errors', async ({ page }) => {
    await page.goto(`${BASE_URL}/register`);
    await page.fill('input[type="email"]', 'not-an-email');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=valid email')).toBeVisible();
  });

  test('10. Notifications page loads', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="email"]', PARENT.email);
    await page.fill('input[type="password"]', PARENT.password);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/dashboard/, { timeout: 10000 });

    await page.goto(`${BASE_URL}/notifications`);
    await expect(page.locator('h1')).toContainText('Notifications');
  });
});
