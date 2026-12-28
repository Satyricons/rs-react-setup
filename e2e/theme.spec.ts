import { test, expect } from '@playwright/test';

test.describe('Тема', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('переключает светлую/тёмную тему через data-theme', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.getByRole('button', { name: /☀️|🌙/iu }).click();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
});
