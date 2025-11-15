// # PRUEBA NO.7
// npx playwright test e2e/votar-por-autos/votar-sin-login.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("Intentar votar sin iniciar sesión (usuario no autenticado)", async ({ page }) => {
  // Abrir el sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 1920, height: 1080});

  // Clic en el logo de Lamborghini
  await page.click('img[title="Lamborghini"]');

  // Esperar que cargue la página de la marca Lamborghini
  await expect(page).toHaveURL(/make\/ckl2phsabijs71623vk0/i);

  // Clic en el modelo Diablo
  await page.click('text=Diablo');

  // Esperar que cargue la página del modelo Diablo
  await expect(page).toHaveURL(/model\/ckl2phsabijs71623vk0%7Cckl2phsabijs71623vqg/i);


  const mensaje = page.locator(".card-text");
  await expect(mensaje).toHaveText("You need to be logged in to vote.", { timeout: 10000 });

  console.log(" El sistema impidió votar sin iniciar sesión, mensaje mostrado correctamente.");
});
