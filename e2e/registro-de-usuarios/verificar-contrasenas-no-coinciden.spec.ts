// 4
// npx playwright test registro-de-usuarios/verificar-contrasenas-no-coinciden.spec.ts --project=chromium --headed
import { test, expect } from "@playwright/test";

test("Verificar mensaje si las contraseñas no coinciden", async ({ page }) => {
  // Abrir la página principal
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Ir al enlace "Register" y esperar que cargue el formulario
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });

  // Llenar todos los campos, pero hacer que las contraseñas no coincidan
  const username = `leopoldoxplaywright${Math.floor(Math.random() * 1000)}`;
  await page.fill("#username", username);
  await page.fill("#firstName", "Emanue");
  await page.fill("#lastName", "Garcia");
  await page.waitForTimeout(1000); 
  await page.fill("#password", "TestUMG100.");
  await page.waitForTimeout(1000); 
  await page.fill("#confirmPassword", "WrongPassword123.");

  // Verificar que el mensaje de error "Passwords do not match" se muestre automáticamente
  const errorMessage = page.locator('.alert.alert-danger', { hasText: 'Passwords do not match' });

  // Esperar a que el mensaje de error sea visible
  await expect(errorMessage).toBeVisible({ timeout: 15000 });

  // Mostrar mensaje en consola si se detecta el mensaje de error correctamente
  const errorText = await errorMessage.textContent();
  console.log("Mensaje de error mostrado:", errorText?.trim());

  // Validar que el mensaje de error indique que las contraseñas no coinciden
  if (errorText?.includes("Passwords do not match")) {
    console.log("Prueba exitosa mostrar un mensaje indicando que las contraseñas no coinciden");
  } else {
    console.log("¡Prueba fallida! El mensaje de error no es el esperado.");
  }

  // Validar que el mensaje de error indique que las contraseñas no coinciden
  await expect(errorMessage).toHaveText("Passwords do not match");
  
  await page.waitForTimeout(2000); 
});
