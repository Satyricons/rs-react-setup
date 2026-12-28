import { test, expect } from '@playwright/test';

test.describe('Корзина', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('добавляет товар в корзину', async ({ page }) => {
    const buyButtons = page.getByRole('button', { name: 'Купить' });
    await buyButtons.first().click();

    await expect(page.getByText(/Товаров: 1/u)).toBeVisible();
    await expect(page.getByText(/Стоимость:/u)).toBeVisible();
  });

  test('меняет количество и пересчитывает итог', async ({ page }) => {
    await page.getByRole('button', { name: 'Купить' }).first().click();

    await page.getByRole('button', { name: '+' }).click();
    await expect(page.getByText(/Товаров: 2/u)).toBeVisible();

    await page.getByRole('button', { name: '-' }).click();
    await expect(page.getByText(/Товаров: 1/u)).toBeVisible();

    const priceText = await page.getByText(/Стоимость:/u).textContent();
    const price = Number(priceText?.match(/[\d.]+/u)?.[0]);
    expect(price).toBeGreaterThan(0);
  });

  test('сохраняет корзину после перезагрузки', async ({ page }) => {
    await page.getByRole('button', { name: 'Купить' }).first().click();
    await expect(page.getByText(/Товаров: 1/u)).toBeVisible();

    await page.reload();

    await expect(page.getByText(/Товаров: 1/u)).toBeVisible();
    await expect(page.getByText(/Стоимость:/u)).toBeVisible();
  });
});
