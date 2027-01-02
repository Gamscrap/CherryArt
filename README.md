Proyecto de página web,

Planeo convertirlo en una app móvil, más tarde.

Los pedidos se agregan al archivo `pedido.xlsx` de la raíz del OneDrive de la cuenta personal que inicia sesión desde el formulario.

## Configuración de OneDrive

1. Registra una aplicación en Microsoft Entra ID para admitir **cuentas personales de Microsoft**.
2. En la configuración de autenticación, agrega la plataforma **Aplicación de página única (SPA)** y registra la URL exacta donde se ejecutará la aplicación (por ejemplo, `http://localhost:5173` para Vite).
3. Agrega el permiso delegado de Microsoft Graph `Files.ReadWrite`.
4. Crea `.env.local` en la raíz del proyecto y configura el Client ID de la aplicación:

   ```text
   VITE_MSAL_CLIENT_ID=tu-client-id
   ```

   El Client ID no es un secreto. No agregues secretos de cliente al código del navegador.
5. Ejecuta `npm run dev` y usa el formulario. La primera vez, Microsoft pedirá iniciar sesión y autorizar el acceso.

En cada envío se conserva el historial y se agregan las filas del pedido al final de `pedido.xlsx`. Si ese archivo aún no existe, se crea. Si los encabezados no coinciden o el archivo cambia mientras se está guardando, el formulario muestra un error en lugar de reemplazar datos silenciosamente. Para un despliegue, registra también su URL pública como URI de redirección SPA en Entra ID.
