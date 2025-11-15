//5
// npx playwright test registro-de-usuarios/campos-numericos.spec.ts --project=chromium --headed
import { test, expect } from "@playwright/test";

test("Verificar que no se permite registrar con números en First Name y Last Name", async ({ page }) => {
  // Abrir la página principal
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Ir al enlace "Register" y esperar que cargue el formulario
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });

  // Llenar los campos con números en lugar de letras
  const username = `leopoldoxplaywright${Math.floor(Math.random() * 1000)}`;
  await page.fill("#username", username);
  await page.fill("#firstName", "12345");  // Números en lugar de texto
  await page.fill("#lastName", "67890");   // Números en lugar de texto
  await page.fill("#password", "TestUMG100.");
  await page.fill("#confirmPassword", "TestUMG100.");

  // Enviar el formulario
  await page.click('button:has-text("Register")');

  // Esperar el resultado
  const result = page.locator(".result");

  // Verificar si el registro fue exitoso (lo que sería un fallo en este caso)
  const successMessage = await result.textContent();
  if (successMessage?.includes("Registration is successful")) {
    console.log("¡Fallo! El sistema permitió el registro con números en First Name y Last Name.");
  } else {
    console.log("¡Prueba exitosa! El sistema no permitió el registro con números en First Name y Last Name.");
  }

  // Asegurarse de que no se muestre un mensaje de éxito
  await expect(result).not.toHaveText("Registration is successful");
});
