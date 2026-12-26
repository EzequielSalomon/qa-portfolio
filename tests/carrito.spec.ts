import { test, expect } from '@playwright/test';

// Precondición: usuario logueado
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});

test('agregar un producto lo muestra en el carrito', async ({ page }) => {
  // 1. Agregar la mochila
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // 2. Verificar que el ícono del carrito marca 1
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  // 3. Entrar al carrito y verificar el producto
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});

test('completar una compra muestra la confirmación', async ({ page }) => {
  // 1. Agregar la mochila e ir al carrito
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  // 2. Completar los datos del comprador
  await page.getByPlaceholder('First Name').fill('Juan');
  await page.getByPlaceholder('Last Name').fill('Perez');
  await page.getByPlaceholder('Zip/Postal Code').fill('5000');
  await page.getByRole('button', { name: 'Continue' }).click();

  // 3. Finalizar y verificar la confirmación
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page).toHaveURL(/checkout-complete/);
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});


test('no permite continuar la compra sin código postal', async ({ page }) => {
  // 1. Agregar la mochila e ir al formulario
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  // 2. Completar los datos, menos el código postal
  await page.getByPlaceholder('First Name').fill('Juan');
  await page.getByPlaceholder('Last Name').fill('Perez');
  await page.getByRole('button', { name: 'Continue' }).click();

  // 3. Verificar el error y que no avanzó
  await expect(page.getByText('Postal Code is required')).toBeVisible();
  await expect(page).toHaveURL(/checkout-step-one/);
});

test('quitar un producto lo elimina del carrito', async ({ page }) => {
  // 1. Agregar la mochila e ir al carrito
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

  // 2. Quitarla
  await page.getByRole('button', { name: 'Remove' }).click();

  // 3. Verificar que ya no está
  await expect(page.getByText('Sauce Labs Backpack')).toHaveCount(0);
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
});