// # PRUEBA NO.8
// npx playwright test e2e/votar-por-autos/verificar-ampliar-imagen.spec.ts --project=chromium --headed
import { test, expect } from "@playwright/test";

test("Verificar comportamiento incorrecto al hacer clic en la imagen del modelo Diablo", async ({ page }) => {
  // Abrir el sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Clic en el logo de Lamborghini
  await page.click('img[title="Lamborghini"]');

  // Esperar que cargue la página de la marca Lamborghini
  await expect(page).toHaveURL(/make\/ckl2phsabijs71623vk0/i);

  // Clic en el modelo Diablo
  await page.click('text=Diablo');

  // Esperar que cargue la página del modelo Diablo
  await expect(page).toHaveURL(/model\/ckl2phsabijs71623vk0%7Cckl2phsabijs71623vqg/i);

  // Localizar la imagen del modelo Diablo
  const imagenModelo = page.locator('a[href="/"] img.img-fluid');
  await expect(imagenModelo).toBeVisible();

  // Guardar URL antes del clic
  const urlAntes = page.url();

  // Hacer clic en la imagen
  await imagenModelo.click();

  // Esperar la carga de redirección
  await page.waitForLoadState("networkidle");

  // Obtener la URL después del clic
  const urlDespues = page.url();

  // Validar el comportamiento
  if (urlDespues === "https://buggy.justtestit.org/") {
    console.log(" Comportamiento incorrecto: al hacer clic en la imagen se redirige al inicio.");
  } else if (urlAntes === urlDespues) {
    console.log(" La imagen no se amplió ni cambió la vista.");
  } else {
    console.log(" La imagen se comportó correctamente (no redirigió al inicio).");
  }

  // Pausa breve para visualizar resultado en modo headed
  await page.waitForTimeout(2000);
});
