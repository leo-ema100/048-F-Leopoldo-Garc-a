//ID -C1
// npx playwright test tests/actualizar-perfil-usuario/informacion-basica.spec.ts --project=chromium --headed
import { test, expect } from "@playwright/test";

test("Actualizar perfil de usuario y verificar mensaje de éxito o error", async ({ page }) => {
  // Abrir el sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // Iniciar sesión
  await page.waitForSelector('input[placeholder="Login"]', { timeout: 15000 });
  await page.waitForSelector('input[type="password"]', { timeout: 15000 });

  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright389");
  await page.fill('input[type="password"]', "TestUMG100.");

  // Hacer clic en el botón Login
  await page.click('button.btn-success');

  // Verificar que se haya iniciado sesión con éxito
  await expect(page.locator('a[href="/profile"]')).toBeVisible({ timeout: 10000 });

  // Ir a la página de perfil
  await page.click('a[href="/profile"]');

  // Esperar que los campos del perfil se carguen
  await page.waitForSelector('input[name="firstName"]');
  await page.waitForSelector('input[name="lastName"]');

  // Llenar los campos de First Name y Last Name
  const newFirstName = "Leonardo";
  const newLastName = "DiCaprio";

  await page.fill('input[name="firstName"]', newFirstName);
  await page.fill('input[name="lastName"]', newLastName);

  // Hacer clic en el botón Save
  await page.click('button[type="submit"]:has-text("Save")');

  // Verificar que el mensaje de éxito aparezca (más específico para el que no tiene 'hidden-md-down')
  const resultMessage = page.locator('.result.alert.alert-success:not(.hidden-md-down)');
  await expect(resultMessage).toBeVisible({ timeout: 15000 });

  // Verificar si es un mensaje de éxito
  const messageText = await resultMessage.textContent();
  if (messageText?.includes("The profile has been saved successful")) {
    console.log("¡Perfil actualizado con éxito!");
  } else if (messageText?.includes("Unknown error")) {
    console.log("¡Fallo! Hubo un error al intentar actualizar el perfil.");
  }

  // Verificar que los valores de los campos se hayan actualizado correctamente
  const updatedFirstName = await page.locator('input[name="firstName"]').inputValue();
  const updatedLastName = await page.locator('input[name="lastName"]').inputValue();
  expect(updatedFirstName).toBe(newFirstName);
  expect(updatedLastName).toBe(newLastName);
});
