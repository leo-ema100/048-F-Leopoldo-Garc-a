// # PRUEBA NO.9
// npx playwright test e2e/votar-por-autos/verificar-limite-paginacion.spec.ts --project=chromium --headed


import { test, expect } from "@playwright/test";

test("Verificar límite dinámico de paginación en la sección 'Overall Rating'", async ({ page }) => {
  // Abrir el sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Hacer clic en la imagen de "Overall Rating"
  await page.click('a[href="/overall"] img.img-fluid.center-block');

  // Esperar que cargue la página /overall
  await expect(page).toHaveURL(/\/overall/i);

  // Localizador del botón siguiente de la paginación (»)
  const botonSiguiente = page.locator('a.btn', { hasText: '»' });

  // Localizador del texto de paginación (ej. "page 2 of 5")
  const textoPagina = page.locator('text=/page \\d+ of \\d+/i');

  // Esperar que el texto de paginación esté visible
  await expect(textoPagina).toBeVisible();

  // Obtener el texto actual y extraer el límite (el número después de "of")
  const textoInicial = await textoPagina.textContent();
  const matchInicial = textoInicial?.match(/page \d+ of (\d+)/i);
  const limite = matchInicial ? parseInt(matchInicial[1], 10) : 5; // fallback en caso de error
  console.log(` Límite detectado automáticamente: ${limite}`);

  // Intentar avanzar más allá del límite detectado
  for (let i = 0; i < limite + 2; i++) {
    await botonSiguiente.click();
    await page.waitForTimeout(500);
  }

  // Obtener el texto final para saber hasta qué página llegó
  const textoFinal = await textoPagina.textContent();
  const matchFinal = textoFinal?.match(/page (\d+) of (\d+)/i);
  const paginaActual = matchFinal ? parseInt(matchFinal[1], 10) : NaN;
  const paginaMaxima = matchFinal ? parseInt(matchFinal[2], 10) : limite;

  console.log(` Página actual: ${paginaActual} de ${paginaMaxima}`);

  // Validar que no excede el límite real
  if (paginaActual > paginaMaxima) {
    console.log(` Error: El sistema permite avanzar hasta la página ${paginaActual}, excediendo el límite (${paginaMaxima}).`);
  } else {
    console.log(" El sistema respeta correctamente el límite de paginación.");
  }

  expect(paginaActual).toBeLessThanOrEqual(paginaMaxima);
});
