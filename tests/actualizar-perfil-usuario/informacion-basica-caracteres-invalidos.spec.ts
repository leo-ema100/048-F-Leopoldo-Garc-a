// ID C2  #FALLO
// npx playwright test tests/actualizar-perfil-usuario/informacion-basica-caracteres-invalidos.spec.ts --project=chromium --headed
import { test, expect } from "@playwright/test";

test("Verificar que no se puede actualizar el perfil con números, caracteres especiales o combinación en First Name y Last Name", async ({ page }) => {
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

  // Lista de pruebas con diferentes combinaciones de datos inválidos
  const invalidInputs = [
    { firstName: "123456", lastName: "654321" }, // Solo números
    { firstName: "!@#$%^", lastName: "&*()_+" }, // Solo caracteres especiales
    { firstName: "John123!", lastName: "Doe@#$" }, // Combinación de números y caracteres especiales
  ];

  for (let i = 0; i < invalidInputs.length; i++) {
    const { firstName, lastName } = invalidInputs[i];

    // Mostrar en consola los datos que estamos ingresando
    console.log(`Ingresando First Name: ${firstName} y Last Name: ${lastName}`);

    // Llenar los campos con los valores
    await page.fill('input[name="firstName"]', firstName);
    await page.fill('input[name="lastName"]', lastName);

    // Hacer clic en el botón Save
    await page.click('button[type="submit"]:has-text("Save")');

    // Agregar retraso para esperar que cargue el mensaje
    await page.waitForTimeout(2000);

    // Solo verificar el mensaje de éxito en el primer caso inválido
    if (i === 0) {
      const resultMessage = page.locator('.result.alert.alert-success:not(.hidden-md-down)');
      const isSuccessMessageVisible = await resultMessage.isVisible({ timeout: 15000 }).catch(() => false);

      if (isSuccessMessageVisible) {
        const messageText = await resultMessage.textContent();
        if (messageText?.includes("The profile has been saved successful")) {
          console.log(`¡Fallo! El sistema permitió la actualización con los valores inválidos: ${firstName} / ${lastName}`);
          await page.screenshot({ path: `screenshot-error-${firstName}-${lastName}.png` });
          throw new Error(`El sistema no debería permitir guardar valores inválidos: ${firstName} / ${lastName}`);
        }
      } else {
        console.log(`¡Prueba exitosa! No se mostró mensaje de éxito para: ${firstName} / ${lastName}`);
        // Verificar si aparece un mensaje de error (si la aplicación lo muestra)
        const errorMessage = page.locator('.result.alert.alert-danger:not(.hidden-md-down)');
        const isErrorMessageVisible = await errorMessage.isVisible({ timeout: 5000 }).catch(() => false);
        if (isErrorMessageVisible) {
          console.log(`¡Prueba exitosa! Se mostró un mensaje de error para: ${firstName} / ${lastName}`);
        }
      }
    } else {
      console.log(`Omitiendo verificación del mensaje de éxito para: ${firstName} / ${lastName} (mensaje ya visible desde el primer caso)`);
    }

    // Limpiar los campos
    await page.fill('input[name="firstName"]', '');
    await page.fill('input[name="lastName"]', '');

    // Ingresar datos válidos para restaurar el estado
    const validFirstName = "Leonardo";
    const validLastName = "DiCaprio";
    await page.fill('input[name="firstName"]', validFirstName);
    await page.fill('input[name="lastName"]', validLastName);

    // Hacer clic en el botón Save
    await page.click('button[type="submit"]:has-text("Save")');

    // Agregar retraso para esperar que cargue el mensaje
    await page.waitForTimeout(2000);

    // Verificar que el mensaje de éxito aparezca para datos válidos
    const resultMessage = page.locator('.result.alert.alert-success:not(.hidden-md-down)');
    await expect(resultMessage).toBeVisible({ timeout: 15000 });

    // Verificar si es un mensaje de éxito
    const messageText = await resultMessage.textContent();
    if (messageText?.includes("The profile has been saved successful")) {
      console.log("¡Prueba exitosa! Los campos fueron actualizados correctamente con datos válidos.");
    } else if (messageText?.includes("Unknown error")) {
      console.log("¡Fallo! Hubo un error al intentar actualizar el perfil con datos válidos.");
      throw new Error("No se mostró el mensaje de éxito para datos válidos.");
    }

    // Verificar que los valores de los campos se hayan actualizado correctamente
    const updatedFirstName = await page.locator('input[name="firstName"]').inputValue();
    const updatedLastName = await page.locator('input[name="lastName"]').inputValue();
    expect(updatedFirstName).toBe(validFirstName);
    expect(updatedLastName).toBe(validLastName);
  }
});