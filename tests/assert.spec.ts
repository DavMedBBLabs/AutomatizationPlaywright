import { test, expect } from "@playwright/test";

test('Play with assertions', async ({ page }) => {
  
    await page.goto('http://uitestingplayground.com/textinput');

    const input = page.locator('#newButtonName');
    const button = page.locator('#updatingButton');

    await expect(input).toBeVisible();
    await input.fill('Hola Mundo');
    await button.click(); 

    await expect(button).toHaveText('Hola Mundo');

});

 