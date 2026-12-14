import { expect, test } from '@playwright/test';

test('renders the weather dashboard heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /weather dashboard/iu })).toBeVisible();
});
