// # PRUEBA NO.1
//npx playwright test e2e/votar-por-autos/votar.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("Votar por el modelo Diablo (usuario autenticado)", async ({ page }) => {
  //  Abrir el sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  //  Esperar y llenar las credenciales
  await page.waitForSelector('input[placeholder="Login"]', { timeout: 15000 });
  await page.waitForSelector('input[type="password"]', { timeout: 15000 });

  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright270");
  await page.fill('input[type="password"]', "TestUMG100.");

  //  Hacer clic en el botón verde Login
  await page.click('button.btn-success');

  //  Verificar login exitoso
  await expect(page.locator('a[href="/profile"]')).toBeVisible({ timeout: 10000 }); //10S de espera

  //  Clic en el logo de Lamborghini
  await page.click('img[title="Lamborghini"]');

  //  Esperar que cargue la página de la marca Lamborghini
  await expect(page).toHaveURL(/make\/ckl2phsabijs71623vk0/i);

  //  Clic en el modelo Diablo
  await page.click('text=Diablo');

  //  Esperar que cargue la página del modelo Diablo
  await expect(page).toHaveURL(/model\/ckl2phsabijs71623vk0%7Cckl2phsabijs71623vqg/i);

  //  Escribir el comentario (usa el id correcto: "comment")
  await page.fill('#comment', "playwright test este carro se lo preste a Messi");

  // Hacer clic en el botón Vote!
  await page.click('button:has-text("Vote!")');

  //  Esperar que la página se recargue completamente
  await page.waitForLoadState("networkidle");

  //  Esperar a que aparezca el mensaje
  const mensaje = page.locator(".card-text");
  await expect(mensaje).toHaveText("Thank you for your vote!", { timeout: 10000 });

  console.log(" Voto realizado correctamente con el modelo Diablo.");
});
