// 1
// npx playwright test registro-de-usuarios/registro-usuario.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("Registro de nuevo usuario en Buggy Cars", async ({ page }) => {
  //  Abrir la página principal
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // Ir al enlace "Register" y esperar que cargue el formulario
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });


const username = `leopoldoxplaywright${Math.floor(Math.random() * 1000)}`;
console.log("Usuario generado:", username);


  // Completar el formulario de registro
  await page.fill("#username", username);
  await page.fill("#firstName", "Emanue");
  await page.fill("#lastName", "Garcia");
  await page.fill("#password", "TestUMG100.");
  await page.fill("#confirmPassword", "TestUMG100.");

  //  Enviar formulario
  await page.click('button:has-text("Register")');

  //  Esperar resultado (éxito o error)
  const result = page.locator(".result");
  await expect(result).toBeVisible({ timeout: 15000 });

  //  Mostrar mensaje real en consola (útil para depurar)
  const mensaje = await result.textContent();
  console.log("Mensaje mostrado:", mensaje?.trim());

  //  Validar registro exitoso
  await expect(result).toHaveText("Registration is successful");

  //  Comprobar que la imagen de usuario esté visible
  await expect(page.locator(".img-fluid")).toBeVisible();
});
