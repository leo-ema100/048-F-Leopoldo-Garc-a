// ID C2.2   #FALLO
// npx playwright test tests/actualizar-perfil-usuario/validacion-campo-addres.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("Validación del campo 'Address' (no debe aceptar solo números ni solo caracteres especiales)", async ({ page }) => {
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
  await page.waitForSelector('textarea[name="address"]');

  // Localizar el textarea de "Address"
  const textarea = page.locator('textarea[name="address"]');

  // 1. Ingresar solo números y verificar que no se guarde
  const soloNumeros = '1234567890';
  await textarea.fill(soloNumeros);
  await page.click('button[type="submit"]:has-text("Save")');

  // Esperar un momento para que el mensaje de error se muestre
  await page.waitForTimeout(2000);

  // Verificar si aparece el mensaje de error
  const errorMessage = page.locator('.result.alert.alert-danger:not(.hidden-md-down)');
  await expect(errorMessage).toBeVisible({ timeout: 15000 });
  const errorText = await errorMessage.textContent();
  expect(errorText).toContain("Unknown error");

  console.log(`¡Prueba exitosa! No se permitió guardar solo números en el campo 'Address'.`);

  // 2. Ingresar solo caracteres especiales y verificar que no se guarde
  const soloCaracteresEspeciales = '!@#$%^&*()_+';
  await textarea.fill(soloCaracteresEspeciales);
  await page.click('button[type="submit"]:has-text("Save")');

  // Esperar un momento para que el mensaje de error se muestre
  await page.waitForTimeout(2000);

  // Verificar si aparece el mensaje de error
  await expect(errorMessage).toBeVisible({ timeout: 15000 });
  const errorText2 = await errorMessage.textContent();
  expect(errorText2).toContain("Unknown error");

  console.log(`¡Prueba exitosa! No se permitió guardar solo caracteres especiales en el campo 'Address'.`);

  // 3. Ingresar una dirección válida (texto + números)
  const direccionValida = '123 Main St';
  await textarea.fill(direccionValida);
  await page.click('button[type="submit"]:has-text("Save")');

  // Verificar que el campo se haya guardado con el valor correcto
  const addressValue = await page.locator('textarea[name="address"]').inputValue();
  expect(addressValue).toBe(direccionValida);

  console.log(`¡Prueba exitosa! La dirección válida '${direccionValida}' fue guardada correctamente en el campo 'Address'.`);
});
