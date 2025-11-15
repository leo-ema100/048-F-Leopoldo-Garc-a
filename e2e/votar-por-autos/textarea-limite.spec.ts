// # PRUEBA NO.4
// npx playwright test e2e/votar-por-autos/textarea-limite.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("Validación del tamaño del textarea de comentario", async ({ page }) => {
  //  Ingresar al sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  //  Iniciar sesión
  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright6554");
  await page.fill('input[type="password"]', "TestUMG100!");
  await page.click('button.btn-success');
  await expect(page.locator('a[href="/profile"]')).toBeVisible();

  // Ir a Lamborghini → Diablo
  await page.click('img[title="Lamborghini"]');
  await expect(page).toHaveURL(/make\/ckl2phsabijs71623vk0/i);
  await page.click('text=Veneno');
  // await expect(page).toHaveURL(/model\/ckl2phsabijs71623vk0%7Cckl2phsabijs71623vqg/i);

  //  Localizar el textarea
  const textarea = page.locator('#comment');

  // Obtener tamaño inicial (altura en píxeles)
  const alturaInicial = await textarea.evaluate(el => el.clientHeight);
  console.log(`📏 Altura inicial del textarea: ${alturaInicial}px`);

  //  Escribir un comentario muy largo
  const textoLargo = `
You call me out upon the waters
The great unknown where feet may fail
And there I find You in the mystery 
In oceans deep my faith will stand
And I will call upon Your Name
And keep my eyes above the waves
When oceans rise
My soul will rest in Your embrace
For I am Yours and You are mine.
`.repeat(5);

  await textarea.fill(textoLargo);

  // Obtener altura final
  const alturaFinal = await textarea.evaluate(el => el.clientHeight);
  console.log(` Altura final del textarea: ${alturaFinal}px`);

  // 6️⃣ Validar si la altura cambió drásticamente
  const diferencia = alturaFinal - alturaInicial;
  console.log(` Diferencia de altura: ${diferencia}px`);

  // Si crece más de 300px, consideramos que no tiene límite
  if (diferencia > 300) {
    console.warn("El textarea sigue creciendo sin límite aparente.");
  } else {
    console.log(" El textarea tiene un límite razonable de expansión.");
  }

  // Assert opcional (marcaría como fallo si crece demasiado)
  expect(alturaFinal - alturaInicial).toBeLessThanOrEqual(300);
});
