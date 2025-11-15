# Comandos de Pruebas tests con Playwright

A continuación se listan **todos** los comandos para ejecutar las pruebas automatizadas con **Playwright** en modo **headed** usando **Chromium**.

---

## Actualizar Perfil de Usuario
1.  
   ```bash
   npx playwright test tests/actualizar-perfil-usuario/informacion-basica.spec.ts --project=chromium --headed
   ```
2.  
   ```bash
    npx playwright test tests/actualizar-perfil-usuario/informacion-basica-caracteres-invalidos.spec.ts --project=chromium --headed
   ```
3.
   ```bash
      npx playwright test tests/actualizar-perfil-usuario/validar-campo-edad.spec.ts --project=chromium --headed
    ```
4.
   ```bash
      npx playwright test tests/actualizar-perfil-usuario/textarea-limite.spec.ts --project=chromium --headed
   ```
5.
   ```bash
     npx playwright test tests/actualizar-perfil-usuario/validacion-campo-addres.spec.ts --project=chromium --headed
   ```
6.
   ```bash
      npx playwright test tests/actualizar-perfil-usuario/validar-campos-vacios.spec.ts --project=chromium --headed
   ```
7.
   ```bash
      npx playwright test tests/actualizar-perfil-usuario/cambio-contrasena.spec.ts --project=chromium --headed
   ```
