import { test, expect } from '@playwright/test';

test('login correcto muestra los productos', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText('Productos')).toBeVisible();
});


test('usuario bloqueado ve un mensaje de error', async ({ page }) => {
  // 1. Abrir la página
  await page.goto('https://www.saucedemo.com');

  // 2. Intentar ingresar con el usuario bloqueado
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 3. Verificar el error y que no entró
  await expect(page.getByText('this user has been locked out')).toBeVisible();
  await expect(page).not.toHaveURL(/inventory/);
});