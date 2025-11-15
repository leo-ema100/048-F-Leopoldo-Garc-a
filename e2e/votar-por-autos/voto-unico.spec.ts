// # PRUEBA NO.2
//npx playwright test e2e/votar-por-autos/voto-unico.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("El usuario no puede votar más de una vez por el mismo auto", async ({ page }) => {
  // 1️⃣ Ingresar al sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // 2️⃣ Iniciar sesión
  await page.waitForSelector('input[placeholder="Login"]');
  await page.waitForSelector('input[type="password"]');
  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright270");
  await page.fill('input[type="password"]', "TestUMG100.");
  await page.click('button.btn-success');

  // 3️⃣ Ir a Lamborghini → Diablo
  await page.click('img[title="Lamborghini"]');
  await expect(page).toHaveURL(/make\/ckl2phsabijs71623vk0/i);
  await page.click('text=Diablo');
  await expect(page).toHaveURL(/model\/ckl2phsabijs71623vk0%7Cckl2phsabijs71623vqg/i);


  // 6️⃣ Verificar el mensaje mostrado
  const mensaje = page.locator(".card-text");
  await expect(mensaje).toHaveText("Thank you for your vote!", { timeout: 10000 });

  console.log("✅ Validado: el usuario no puede votar más de una vez por el mismo modelo.");
});
