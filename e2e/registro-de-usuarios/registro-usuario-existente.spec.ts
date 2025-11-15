// 2
// npx playwright test registro-de-usuarios/registro-usuario-existente.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("Validación de usuario existente", async ({ page }) => {
  // Abrir la página principal
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // Ir al enlace "Register" y esperar que cargue el formulario
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });

  // Crear un nombre de usuario único para el registro
  const username = `leopoldoxplaywright${Math.floor(Math.random() * 1000)}`;
  console.log("Usuario generado:", username);

  // Completar el formulario de registro
  await page.fill("#username", username);
  await page.fill("#firstName", "Emanue");
  await page.fill("#lastName", "Garcia");
  await page.fill("#password", "TestUMG100.");
  await page.fill("#confirmPassword", "TestUMG100.");

  // Enviar formulario
  await page.click('button:has-text("Register")');

  // Esperar resultado del primer registro (éxito)
  const result = page.locator(".result");
  await expect(result).toBeVisible({ timeout: 15000 });
  
  const mensaje = await result.textContent();
  console.log("Mensaje mostrado:", mensaje?.trim());

  // Validar registro exitoso
  await expect(result).toHaveText("Registration is successful");

  // Ahora, intentar registrar el mismo usuario nuevamente
  await page.click('text=Register');  // Volver al formulario de registro
  await page.waitForSelector("#username", { timeout: 15000 });

  // Completar el formulario con las mismas credenciales
  await page.fill("#username", username);
  await page.fill("#firstName", "Emanue");
  await page.fill("#lastName", "Garcia");
  await page.fill("#password", "TestUMG100.");
  await page.fill("#confirmPassword", "TestUMG100.");

  // Enviar el formulario de nuevo
  await page.click('button:has-text("Register")');

  // Esperar el resultado del intento de registro fallido
  await expect(result).toBeVisible({ timeout: 15000 });

  // Validar el mensaje de error para usuario existente
  const errorMensaje = await result.textContent();
  console.log("Mensaje de error:", errorMensaje?.trim());

  // Verificar que el mensaje sea el esperado para un usuario ya existente
  if (errorMensaje?.includes("UsernameExistsException")) {
    console.log("¡Prueba exitosa! El sistema no permitió registrar el usuario existente.");
  } else {
    console.log("¡Prueba fallida! El sistema no mostró el error esperado.");
  }
});
