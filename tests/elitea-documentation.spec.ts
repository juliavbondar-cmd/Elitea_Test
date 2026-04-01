import { test, expect } from '@playwright/test';

test.describe('ELITEA Documentation Navigation', () => {
  test('should navigate to the ELITEA Documentation page and verify welcome text', async ({ page }) => {
    // Step 1: Navigate to the ELITEA homepage
    await page.goto('https://elitea.ai/');

    // Step 2: Click the documentation link
    await page.click('a[href="https://elitea.ai/docs/"]');

    // Step 3: Wait until the page URL contains 'docs'
    await page.waitForURL(/docs/);

    // Step 4: Verify the welcome text is visible on the page
    await expect(
      page.getByText('Welcome to ELITEA Documentation')
    ).toBeVisible();
  });
});
