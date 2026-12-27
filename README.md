# Cumple de Ámbar (8 años) - Confirmación de asistencia

Formulario web simple para confirmar asistencia al cumpleaños de Ámbar (adultos, niños o grupos familiares), guardando las respuestas en Google Sheets y manteniendo el listado privado.

## Cómo configurarlo

### 1. Google Sheets + Apps Script
1. Creá una hoja de cálculo nueva en Google Sheets.
2. Andá a **Extensiones → Apps Script**.
3. Borrá el contenido inicial y pegá el código de `google-apps-script.gs`.
4. Hacé clic en **Implementar → Nueva implementación**:
   - Tipo: **Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
5. Copiá la URL que termina en `/exec` y pegala en `GOOGLE_SCRIPT_URL` dentro de `index.html`.

Cuando entre la primera confirmación, el script crea automáticamente dos pestañas:
- **`Confirmaciones`**: una fila por cada confirmación (`Nombre / Familia`, `Adultos`, `Niños`, `Total`, `Detalle`, `Fecha`).
- **`Resumen`**: totales automáticos (confirmaciones recibidas, total adultos, total niños y total general).

### 2. Publicar en GitHub Pages
1. Subí este proyecto a un repositorio nuevo de GitHub.
2. En el repo, andá a **Settings → Pages** y elegí **Deploy from a branch** (`main`, carpeta `/ (root)`).
3. Compartí el link generado por WhatsApp.
