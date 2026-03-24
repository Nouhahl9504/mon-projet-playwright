import { test, expect } from '@playwright/test';

test('ouvrir Google', async ({ page }) => {
  await page.goto('https://fr.wikipedia.org');
  await expect(page).toHaveTitle(/Wikipedia/);
});