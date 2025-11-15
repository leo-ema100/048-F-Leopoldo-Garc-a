# Comandos de Pruebas E2E con Playwright

A continuación se listan **todos** los comandos para ejecutar las pruebas automatizadas con **Playwright** en modo **headed** usando **Chromium**.

---

## Registro de Usuario

1.  
   ```bash
   npx playwright test registro-de-usuarios/registro-usuario.spec.ts --project=chromium --headed
   ```
2.  
   ```bash
    npx playwright test registro-de-usuarios/registro-usuario-existente.spec.ts --project=chromium --headed
   ```
3.
   ```bash
      npx playwright test registro-de-usuarios/verificar-estado-boton-register.spec.ts --project=chromium --headed
    ```
4.
   ```bash
      npx playwright test registro-de-usuarios/verificar-contrasenas-no-coinciden.spec.ts --project=chromium --headed
   ```
5.
   ```bash
      npx playwright test registro-de-usuarios/campos-numericos.spec.ts --project=chromium --headed
   ```
6.
   ```bash
      npx playwright test registro-de-usuarios/verificar-contrasenas-invalidas.spec.ts --project=chromium --headed
   ```

## Actualizar Perfil de Usuario
1.  
   ```bash
   npx playwright test e2e/actualizar-perfil-usuario/informacion-basica.spec.ts --project=chromium --headed
   ```
2.  
   ```bash
    npx playwright test e2e/actualizar-perfil-usuario/informacion-basica-caracteres-invalidos.spec.ts --project=chromium --headed
   ```
3.
   ```bash
      npx playwright test e2e/actualizar-perfil-usuario/validar-campo-edad.spec.ts --project=chromium --headed
    ```
4.
   ```bash
      npx playwright test e2e/actualizar-perfil-usuario/textarea-limite.spec.ts --project=chromium --headed
   ```
5.
   ```bash
     npx playwright test e2e/actualizar-perfil-usuario/validacion-campo-addres.spec.ts --project=chromium --headed
   ```
6.
   ```bash
      npx playwright test e2e/actualizar-perfil-usuario/validar-campos-vacios.spec.ts --project=chromium --headed
   ```
7.
   ```bash
      npx playwright test e2e/actualizar-perfil-usuario/cambio-contrasena.spec.ts --project=chromium --headed
   ```
## Votar por Autos
1.  
   ```bash
   npx playwright test e2e/votar-por-autos/votar.spec.ts --project=chromium --headed
   ```
2.  
   ```bash
   npx playwright test e2e/votar-por-autos/voto-contador.spec.ts --project=chromium --headed
   ```
3.
   ```bash
      npx playwright test e2e/votar-por-autos/voto-contador.spec.ts --project=chromium --headed
    ```
4.
   ```bash
      npx playwright test e2e/votar-por-autos/textarea-limite.spec.ts --project=chromium --headed
   ```
5.
   ```bash
     npx playwright test e2e/votar-por-autos/comentario-limite.spec.ts --project=chromium --headed
   ```
6.
   ```bash
      npx playwright test e2e/votar-por-autos/validar-tabla-comentarios.spec.ts --project=chromium --headed
   ```
7.
   ```bash
      npx playwright test e2e/votar-por-autos/votar-sin-login.spec.ts --project=chromium --headed
   ```
8.
   ```bash
     npx playwright test e2e/votar-por-autos/verificar-ampliar-imagen.spec.ts --project=chromium --headed
   ```
9.
   ```bash
      npx playwright test e2e/votar-por-autos/verificar-limite-paginacion.spec.ts --project=chromium --headed
   ```
