import { test, expect } from '@playwright/test';

test('login correcto muestra los productos', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText('Products')).toBeVisible();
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

test('login sin contraseña muestra un mensaje de error', async ({ page }) => {
  // Dado que estoy en la página de login
  await page.goto('https://www.saucedemo.com');

  // Cuando ingreso un usuario y dejo la contraseña vacía
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByRole('button', { name: 'Login' }).click();

  // Entonces veo que la contraseña es obligatoria
  await expect(page.getByText('Password is required')).toBeVisible();
  await expect(page).not.toHaveURL(/inventory/);
});