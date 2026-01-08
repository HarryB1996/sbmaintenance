import { test, expect } from '@playwright/test';

test('homepage has title and links', async ({ page }) => {
    await page.goto('/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Graffiti Removal/);

    // Check for hero text
    await expect(page.locator('h1')).toContainText('Wellington\'s Largest Specialist Graffiti Removal Company');

    // Click the "Gallery" link.
    await page.click('text=Gallery');

    // Expects page to have a URL containing gallery.
    await expect(page).toHaveURL(/.*gallery/);
});
