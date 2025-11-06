import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://riwi.io/');
  await page.getByRole('listitem').filter({ hasText: 'Coders' }).getByRole('link').click();
  await page.getByRole('link', { name: 'Registrate ahora' }).click();
  await page.getByRole('link', { name: 'Política de Tratamiento de Datos Personales' }).click();
  await page.goto('https://ingtac.com.co/riwi/politica-de-tratamiento-de-datos/');
});