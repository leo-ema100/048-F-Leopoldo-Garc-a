// 3
// npx playwright test registro-de-usuarios/verificar-estado-boton-register.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("Verificar estado del botón Register según los campos llenados", async ({ page }) => {
  // Abrir la página principal
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Ir al enlace "Register" y esperar que cargue el formulario
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });

  // Verificar que el botón de registro está deshabilitado al principio
  const registerButton = page.locator('button:has-text("Register")');
  const isButtonDisabled = await registerButton.isDisabled();
  
  // Mostrar mensaje en consola
  if (isButtonDisabled) {
    console.log("El botón 'Register' está deshabilitado al principio, como se espera.");
  } else {
    console.log("Error: El botón 'Register' debería estar deshabilitado al principio.");
  }

  // Llenar todos los campos para habilitar el botón de registro
  const username = `leopoldoxplaywright${Math.floor(Math.random() * 1000)}`;
  await page.fill("#username", username);
  await page.waitForTimeout(1000); 
  await page.fill("#firstName", "Emanue");
  await page.waitForTimeout(1000); 
  await page.fill("#lastName", "Garcia");
  await page.waitForTimeout(1000); 
  await page.fill("#password", "TestUMG100.");
  await page.waitForTimeout(1000); 
  await page.fill("#confirmPassword", "TestUMG100.");

  // Verificar que el botón de registro está habilitado
  const isButtonEnabled = await registerButton.isEnabled();
  
  // Mostrar mensaje en consola
  if (isButtonEnabled) {
    console.log("El botón 'Register' está habilitado después de llenar todos los campos, como se espera.");
  } else {
    console.log("Error: El botón 'Register' debería estar habilitado después de completar todos los campos.");
  }

  // Validar el estado final del botón (habilitado)
  await expect(registerButton).toBeEnabled();
// Pausar la ejecución por 5 segundos para observar el estado en la interfaz Delay
  await page.waitForTimeout(5000); // 5000 milisegundos = 5 segundos
});
