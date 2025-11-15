// EXTRA
// npx playwright test tests/actualizar-perfil-usuario/cambio-contrasena.spec.ts --project=chromium --headed

//IMPORTANTE SI SE EJECUTA ESTE CODIGO DEBERA DE REGRESAR LA CONTRASEÑA ORIGINAL QUE ES TestUMG100.. PARA QUE NO HAYA PROBLEMAS CON LOS DEMAS TESTS

import { test, expect } from "@playwright/test";

test("Cambiar contraseña y verificar inicio de sesión con la nueva contraseña", async ({ page }) => {
  // Abrir el sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // Iniciar sesión con la contraseña actual
  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright389");
  await page.fill('input[type="password"]', "TestUMG100.");
  await page.click('button.btn-success');
  await expect(page.locator('a[href="/profile"]')).toBeVisible();

  // Ir a la página de perfil
  await page.click('a[href="/profile"]');
  await page.waitForSelector('input[name="currentPassword"]');

  // Cambiar la contraseña
  const newPassword = "NuevaContraseña200.";

  // Llenar los campos para cambiar la contraseña
  await page.fill('input[name="currentPassword"]', "TestUMG100.");
  await page.fill('input[name="newPassword"]', newPassword);
  await page.fill('input[name="newPasswordConfirmation"]', newPassword);

  // Hacer clic en el botón Save para guardar los cambios
  await page.click('button[type="submit"]:has-text("Save")');

  // Verificar que el mensaje de éxito aparece
  const successMessage = page.locator('.result.alert.alert-success:not(.hidden-md-down)');
  await expect(successMessage).toBeVisible({ timeout: 15000 });

  const successText = await successMessage.textContent();
  expect(successText).toContain("The profile has been saved successful");

  console.log("¡Prueba exitosa! La contraseña fue cambiada correctamente.");

  // Logout
  await page.click('a[href="javascript:void(0)"]'); // Click en el enlace Logout
  await page.waitForSelector('input[placeholder="Login"]'); // Esperar a que la página de login se cargue

  console.log("¡Prueba exitosa! Usuario deslogueado.");

  // Iniciar sesión con la nueva contraseña
  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright389");
  await page.fill('input[type="password"]', newPassword);
  await page.click('button.btn-success');

  // Verificar que el login sea exitoso y redirija a la página de perfil
  await expect(page.locator('a[href="/profile"]')).toBeVisible({ timeout: 15000 });
  console.log("¡Prueba exitosa! Inició sesión con la nueva contraseña.");
});
