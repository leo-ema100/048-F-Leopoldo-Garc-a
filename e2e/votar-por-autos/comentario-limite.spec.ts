// # PRUEBA NO.5
// npx playwright test e2e/votar-por-autos/comentario-limite.spec.ts --project=chromium --headed
import { test, expect } from "@playwright/test";

test("Validar mensaje de error cuando el comentario excede el límite permitido", async ({ page }) => {
  //  Ingresar al sitio
  await page.goto("https://buggy.justtestit.org/");
  await page.setViewportSize({ width: 710, height: 735 });

  //  Iniciar sesión
  await page.fill('input[placeholder="Login"]', "leopoldoxplaywright6554");
  await page.fill('input[type="password"]', "TestUMG100!");
  await page.click('button.btn-success');
  await expect(page.locator('a[href="/profile"]')).toBeVisible();

  //  Ir a Lamborghini → Seleccionar Modelo
  await page.click('img[title="Lamborghini"]');
  await expect(page).toHaveURL(/make\/ckl2phsabijs71623vk0/i);
  await page.click('text=Veneno');
//   await expect(page).toHaveURL(/model\/ckl2phsabijs71623vk0%7Cckl2phsabijs71623vqg/i);

  //  Escribir un comentario muy largo
  const comentarioLargo = "Hola Mundo".repeat(1500); // excede el límite permitido
  await page.fill('#comment', comentarioLargo);

  //  Click al boton para votar
  await page.click('button:has-text("Vote!")');

  //  Validar el mensaje de error
  const alerta = page.locator('.alert-danger');
  await expect(alerta).toHaveText("comment is too long");

  console.log(" Validado: el sistema muestra el mensaje 'Comment is too long' cuando el texto excede el límite.");
});
