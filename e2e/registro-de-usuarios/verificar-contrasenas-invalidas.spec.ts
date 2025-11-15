// 6
//  npx playwright test registro-de-usuarios/verificar-contrasenas-invalidas.spec.ts --project=chromium --headed
import { test, expect } from "@playwright/test";

test("Verificar que el sistema no permita contraseñas inválidas", async ({ page }) => {
  // Abrir la página principal
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // Ir al enlace "Register" y esperar que cargue el formulario
  await page.click('text=Register');
  await page.waitForSelector("#username", { timeout: 15000 });

  // Llenar los campos con contraseñas inválidas en diferentes escenarios
  const username = `user${Math.floor(Math.random() * 1000)}`;
  const firstName = "Emanue";
  const lastName = "Garcia";

  // Escenarios de contraseñas no válidas
  const invalidPasswords = [
    { password: "short", confirmPassword: "short" },                // Contraseña corta
    { password: "alllowercase", confirmPassword: "alllowercase" }, // Solo minúsculas
    { password: "nouppercase1!", confirmPassword: "nouppercase1!" }, // Sin mayúsculas
    { password: "noSymbol123", confirmPassword: "noSymbol123" },    // Sin símbolos
    { password: "12345678!", confirmPassword: "12345678!" }         // Sin mayúsculas, solo números y símbolo
  ];

  for (let i = 0; i < invalidPasswords.length; i++) {
    const { password, confirmPassword } = invalidPasswords[i];

    // Llenar los campos con los valores
    await page.fill("#username", username);
    await page.fill("#firstName", firstName);
    await page.fill("#lastName", lastName);
    await page.fill("#password", password);
    await page.fill("#confirmPassword", confirmPassword);

    // Enviar el formulario
    await page.click('button:has-text("Register")');

    // Esperar el resultado
    const result = page.locator(".result");

    // Verificar que no aparece el mensaje "Registration is successful"
    const successMessage = await result.textContent();
    if (successMessage?.includes("Registration is successful")) {
      console.log(`¡Fallo! El sistema permitió el registro con la contraseña: ${password}`);
    } else {
      console.log(`¡Prueba exitosa! El sistema **NO** permitió el registro con la contraseña: ${password}`);
    }

    // Validar que no se muestre el mensaje "Registration is successful"
    await expect(result).not.toHaveText("Registration is successful");
  }
});
