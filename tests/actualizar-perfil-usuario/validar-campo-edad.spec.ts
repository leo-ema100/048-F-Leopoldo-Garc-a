// ID - C2.1
// npx playwright test tests/actualizar-perfil-usuario/validar-campo-edad.spec.ts --project=chromium --headed
import { test, expect } from "@playwright/test";

test("Verificar validación del campo 'Age' (solo números permitidos)", async ({ page }) => {
  // Abrir el sitio y acceder al perfil
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });
  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright389");
  await page.fill('input[type="password"]', "TestUMG100.");
  await page.click('button.btn-success');
  await page.click('a[href="/profile"]');
  await page.waitForSelector('input[name="age"]');

  // Ingresar letras y verificar si muestra un error
  await page.fill('input[name="age"]', 'abcd');
  await page.click('button[type="submit"]:has-text("Save")');

  // Esperar un momento para que el mensaje de error se muestre
  await page.waitForTimeout(2000);

  // Buscar el mensaje de error visible (sin la clase 'hidden-md-down')
  const errorMessage = page.locator('.result.alert.alert-danger:not(.hidden-md-down)');
  await expect(errorMessage).toBeVisible({ timeout: 15000 });

  const errorText = await errorMessage.textContent();
  expect(errorText).toContain("Unknown error");
  
  // Mensaje de consola validando que el error apareció correctamente
  console.log("¡Prueba exitosa! Se mostró el mensaje de error 'Unknown error' al ingresar letras en el campo 'Age'.");

  // Ingresar números y verificar si guarda correctamente
  await page.fill('input[name="age"]', '25');
  await page.click('button[type="submit"]:has-text("Save")');

  // Verificar que el campo se haya guardado con el valor correcto
  const ageValue = await page.locator('input[name="age"]').inputValue();
  expect(ageValue).toBe('25');

  // Mensaje de consola validando que se guardó correctamente el valor numérico
  console.log("¡Prueba exitosa! El valor '25' fue guardado correctamente en el campo 'Age'.");
});
