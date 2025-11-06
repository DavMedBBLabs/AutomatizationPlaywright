import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('listitem').filter({ hasText: ' Products' }).click();
  await page.getByText('Men > Tshirts').click();
  await page.getByRole('link', { name: ' View Product' }).first().click();
  await page.locator('#quantity').click();
  await page.locator('#quantity').fill('5');
  await page.getByRole('button', { name: ' Add to cart' }).click();
  await page.getByRole('link', { name: 'View Cart' }).click();
  await page.locator('.cart_quantity_delete').click();
  await page.getByRole('link', { name: 'here' }).click();
});