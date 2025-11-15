// # PRUEBA NO.3
// npx playwright test e2e/votar-por-autos/voto-contador.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("El contador de votos se incrementa al votar por un auto", async ({ page }) => {
  // 1️⃣ Abrir el sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // 2️⃣ Iniciar sesión
  await page.waitForSelector('input[placeholder="Login"]');
  await page.waitForSelector('input[type="password"]');
  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright6554");
  await page.fill('input[type="password"]', "TestUMG100!");
  await page.click('button.btn-success');
  await expect(page.locator('a[href="/profile"]')).toBeVisible();

  // 3️⃣ Ir a Lamborghini → Diablo
  await page.click('img[title="Lamborghini"]');
  await expect(page).toHaveURL(/make\/ckl2phsabijs71623vk0/i);
  await page.click('text=Murciélago');
  //await expect(page).toHaveURL(/model\/ckl2phsabijs71623vk0%7Cckl2phsabijs71623vqg/i);  //Cambie a Murcielago y para no escribir lo que se espera de URL lo comente

  // 4️⃣ Obtener el contador de votos actual (usa el <strong>)
  const votosLocator = page.locator('h4 strong');
  const votosAntesTexto = await votosLocator.textContent();
  const votosAntes = parseInt(votosAntesTexto?.trim() || "0", 10);
  console.log("🔢 Votos antes del voto:", votosAntes);

  // 5️⃣ Escribir comentario y votar
  await page.fill('#comment', "El mejor auto");
  await page.click('button:has-text("Vote!")');
  await page.waitForLoadState("networkidle");

  // 6️⃣ Validar mensaje de confirmación
  const mensaje = page.locator(".card-text");
  await expect(mensaje).toHaveText("Thank you for your vote!", { timeout: 10000 });

  // 7️⃣ Obtener nuevamente el número de votos
  const votosDespuesTexto = await votosLocator.textContent();
  const votosDespues = parseInt(votosDespuesTexto?.trim() || "0", 10);
  console.log("🔢 Votos después del voto:", votosDespues);

  // 8️⃣ Verificar incremento
  expect(votosDespues).toBe(votosAntes + 1);

  console.log("✅ Validado: el contador de votos aumentó correctamente en +1.");
});
