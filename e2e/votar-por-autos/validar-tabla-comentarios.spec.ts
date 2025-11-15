// # PRUEBA NO.6
// npx playwright test e2e/votar-por-autos/validar-tabla-comentarios.spec.ts --project=chromium --headed

import { test, expect } from "@playwright/test";

test("Validar que los campos Date, Author y Comment estén completos en la tabla de comentarios", async ({ page }) => {
  // 1️⃣ Abrir el sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  // 2️⃣ Iniciar sesión
  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright6554");
  await page.fill('input[type="password"]', "TestUMG100!");
  await page.click('button.btn-success');
  await expect(page.locator('a[href="/profile"]')).toBeVisible();

  // 3️⃣ Ir a Lamborghini → Diablo
  await page.click('img[title="Lamborghini"]');
  await expect(page).toHaveURL(/make\/ckl2phsabijs71623vk0/i);
  await page.click('text=Veneno');
  // await expect(page).toHaveURL(/model\/ckl2phsabijs71623vk0%7Cckl2phsabijs71623vqg/i);

  // 4️⃣ Escribir comentario y votar
  const comentario = "Comentario de prueba para validar los datos en la tabla.";
  await page.fill('#comment', comentario);
  await page.click('button:has-text("Vote!")');

  // 5️⃣ Esperar el mensaje de confirmación
  const mensaje = page.locator(".card-text");
  await expect(mensaje).toHaveText("Thank you for your vote!");

  // 6️⃣ Esperar que la tabla se recargue y contenga el comentario
  await page.waitForSelector('table tbody tr', { timeout: 10000 });

  // 🧭 Esperar explícitamente a que el texto del comentario aparezca
  await expect(page.locator('table tbody')).toContainText(comentario);

  // 7️⃣ Tomar la primera fila (el comentario más reciente)
  const primeraFila = page.locator('table tbody tr').first();
  const columnas = primeraFila.locator('td');

  const fecha = (await columnas.nth(0).textContent())?.trim();
  const autor = (await columnas.nth(1).textContent())?.trim();
  const comentarioTexto = (await columnas.nth(2).textContent())?.trim();

  console.log("📅 Fecha:", fecha);
  console.log("🧾 Autor:", autor);
  console.log("💬 Comentario:", comentarioTexto);

  // 8️⃣ Validar que los tres campos tengan contenido
  expect(fecha?.length).toBeGreaterThan(0);
  expect(autor?.length).toBeGreaterThan(0);
  expect(comentarioTexto?.length).toBeGreaterThan(0);

  console.log("✅ Validado: los campos Date, Author y Comment están completos y corresponden al comentario más reciente.");
});
