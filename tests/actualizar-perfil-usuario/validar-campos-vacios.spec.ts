// ID H1
// npx playwright test tests/actualizar-perfil-usuario/validar-campos-vacios.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("Validar que los campos 'First Name' y 'Last Name' sean requeridos y el botón Save se desactive", async ({ page }) => {
  // Ingresar al sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // Iniciar sesión
  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright389");
  await page.fill('input[type="password"]', "TestUMG100.");
  await page.click('button.btn-success');
  await expect(page.locator('a[href="/profile"]')).toBeVisible();

  // Ir a la página de perfil
  await page.click('a[href="/profile"]');
   await page.waitForSelector('input[name="firstName"]');
  await page.waitForSelector('input[name="lastName"]');

  // Borrar los campos 'First Name' y 'Last Name'
  await page.fill('input[name="firstName"]', '');
  await page.fill('input[name="lastName"]', '');

  // Verificar que los mensajes de error sean visibles
  const firstNameError = page.locator('div.alert.alert-danger:has-text("First Name is required")');
  const lastNameError = page.locator('div.alert.alert-danger:has-text("Last Name is required")');
  await expect(firstNameError).toBeVisible({ timeout: 5000 });
  await expect(lastNameError).toBeVisible({ timeout: 5000 });

  // Verificar que el botón Save esté deshabilitado
  const saveButton = page.locator('button[type="submit"]:has-text("Save")');
  const isSaveButtonDisabled = await saveButton.isDisabled();
  expect(isSaveButtonDisabled).toBe(true);

  console.log("¡Prueba exitosa! Los mensajes de error fueron mostrados y el botón 'Save' está deshabilitado.");
});
