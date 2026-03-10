import { test, expect } from '@playwright/test';

test.describe('Legacy Retirement', () => {
  test('should load the modern application without any PHP intervention', async ({ page }) => {
    // Intercept all requests to check for PHP calls
    const phpRequests = [];
    page.on('request', request => {
      if (request.url().includes('.php')) {
        phpRequests.push(request.url());
      }
    });

    await page.goto('/');
    
    // Verify title
    await expect(page).toHaveTitle(/Lawn Czar - Modernized/);
    
    // Verify essential modern UI elements exist
    await expect(page.locator('lc-navbar')).toBeVisible();
    await expect(page.locator('lc-main-nav')).toBeVisible();
    
    // Check for any PHP calls
    expect(phpRequests).toHaveLength(0);
  });
});
