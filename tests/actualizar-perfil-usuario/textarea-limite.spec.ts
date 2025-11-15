// ID C3
// npx playwright test tests/actualizar-perfil-usuario/textarea-limite.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("Validación del tamaño del textarea 'Address'", async ({ page }) => {
  // Ingresar al sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 1920, height: 1080 });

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

  // Obtener tamaño inicial (altura en píxeles)
  const alturaInicial = await textarea.evaluate(el => el.clientHeight);
  console.log(`📏 Altura inicial del textarea 'Address': ${alturaInicial}px`);

  // Escribir un comentario muy largo (más de 300 caracteres)
  const textoLargo = `
  1234567890 Address Line 1
  1234567890 Address Line 2
  1234567890 Address Line 3
  1234567890 Address Line 4
  1234567890 Address Line 5
  `.repeat(10);  // Asegúrate de que el texto sea suficientemente largo

  await textarea.fill(textoLargo);

  // Obtener altura final
  const alturaFinal = await textarea.evaluate(el => el.clientHeight);
  console.log(`📏 Altura final del textarea 'Address': ${alturaFinal}px`);

  // Validar si la altura cambió drásticamente
  const diferencia = alturaFinal - alturaInicial;
  console.log(`📐 Diferencia de altura: ${diferencia}px`);

  // Si crece más de 300px, consideramos que no tiene límite
  if (diferencia > 300) {
    console.warn("El textarea sigue creciendo sin límite aparente.");
  } else {
    console.log("El textarea 'Address' tiene un límite razonable de expansión.");
  }

  // Assert opcional (marcaría como fallo si crece demasiado)
  expect(alturaFinal - alturaInicial).toBeLessThanOrEqual(300);

  // Esperar un momento para que el mensaje de error se muestre
  await page.waitForTimeout(2000);
});
