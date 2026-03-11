import { test, expect } from '@playwright/test';

test.describe('Add Map Pin Workflow', () => {
  test('should allow authenticated operator to place a pin', async ({ page }) => {
    // Navigate to the app
    await page.goto('/');

    // Assume we are authenticated (or skip if not implemented)
    // Click Add button
    const addButton = page.locator('add-toggle button');
    await expect(addButton).toBeVisible();
    await addButton.click();

    // Verify Add Mode visual feedback
    const map = page.locator('#map');
    await expect(map).toHaveCSS('cursor', 'crosshair');

    // Small wait to ensure Leaflet has handled the cursor change and is ready for click
    await page.waitForTimeout(500);

    // Click on map to drop pin
    await map.click({ position: { x: 100, y: 100 } });

    // Verify form overlay appears
    const form = page.locator('sale-form');
    await expect(form).toBeVisible({ timeout: 15000 });

    // Fill form
    await form.locator('input[name="title"]').fill('New Estate Sale');
    await form.locator('textarea[name="description"]').fill('Big sale this weekend!');
    
    // Save
    await form.locator('button[type="submit"]').click();

    // Verify pin is visible on map (check for marker element or specific style)
    await expect(page.locator('.leaflet-marker-icon')).toHaveCount(1);
  });
});
