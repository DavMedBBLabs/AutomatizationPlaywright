import { test, expect } from "@playwright/test";

test('Add product to cart', async ({ page }) => {

    // Ir a la página de productos
    await page.goto('https://automationexercise.com/products');

    // Hacer hover en el primer producto
    const firstProduct = page.locator('.productinfo').first();
    await firstProduct.hover();
    // Hacer clic en el botón "Add to cart"
    await firstProduct.locator('text=Add to cart').click();

    // Esperar a que aparezca el modal de confirmación
    const modal = page.locator('.modal-content');
    await expect(modal).toBeVisible();

    // Verificar modal y texto de confirmación
    await expect(modal.locator('text=Added!')).toBeVisible();

});

test('end to end purchase flow', async ({ page }) => {
    //Ir al home
    await page.goto('https://automationexercise.com/');

    //Verificar que la página cargó correctamente
    await expect(page).toHaveURL('https://automationexercise.com/');

    //Ir a la seción de productos
    const sidebar = page.locator('.left-sidebar .category-products');

    // Toggle del collapse MEN (más específico y estable)
    const menToggle = sidebar.locator('a[href="#Men"]');
    await menToggle.click();

    // Verifica que el panel se abrió
    const menPanel = sidebar.locator('#Men');
    await expect(menPanel).toBeVisible();

    // Hacer clic en la subcategoría JEANS
    await menPanel.locator('a[href="/category_products/6"]').click();

    // Entrar al primer producto filtrado
    await page.locator('.choose').first().click();

    // Aumentar cantidad
    const quantityInput = page.locator('input#quantity');
    await quantityInput.fill('3');

    // Añadir al carrito
    await page.locator('button.btn.btn-default.cart').click();

    // Ver modal de confirmación
    const modal = page.locator('div.modal-content');
    await expect(modal).toBeVisible();

    // Ir al carrito
    await modal.locator('a[href="/view_cart"]').click();

    // Verificar que el producto está en el carrito

    // Eliminar el producto del carrito
});