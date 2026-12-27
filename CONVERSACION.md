# Registro de Conversación — Cumple de Ámbar

Fecha: 2026-12-27

---

## 1. Idea inicial

**Usuario:**
> Quiero hacer algo similar a esto (`RegistroBalconada`), pero en otra hoja de cálculo, en otra carpeta de GitHub y en otra carpeta local. Primero pensemos. Lo que quiero hacer es llevar la cuenta de los invitados que me confirmen que van al cumple de mi hija, tiene 8 años, así que van acompañados los invitados, pero también hay invitados adultos que van sin hijos (abuelos, primos, tíos, etc...) puede pasar que por ahí va un grupo familiar también...

**Asistente:**
Analizó la arquitectura de `RegistroBalconada` (`index.html` estático + `google-apps-script.gs` conectado a Google Sheets) y propuso el diseño para el cumpleaños:
1. **Formato simple** por confirmación/grupo con contadores `− / +` de **Adultos** y **Niños** (cubre niños acompañados, adultos solos y grupos familiares) vs. lista persona por persona.
2. Opción de incluir o no **"No puedo ir"**.
3. Privacidad del listado (**oculto** para los invitados vs. visible).
4. Datos extra opcionales (alergias, comentarios, info del evento).
5. Nombre de la carpeta local / repositorio.

---

## 2. Decisiones definidas

**Usuario:**
> 1) Me parece interesante, vamos con el formato simple
> 2) No es necesario (sin opción "No puedo ir")
> 3) Sí, que sea oculto
> 4) No, ninguno (sin datos extra)
> 5) `d:\00-Desarrollo\CumpleAmbar`

**Asistente:**
Creó el proyecto en `d:\00-Desarrollo\CumpleAmbar` con Git inicializado:
- `index.html`: formulario mobile-friendly para el cumple de 8 años de Ámbar (Nombre o familia, contadores `− / +` de Adultos y Niños con total en vivo, campo opcional de nombres y pantalla de agradecimiento sin mostrar el listado).
- `google-apps-script.gs`: guarda cada confirmación en la pestaña `Confirmaciones` (`Nombre / Familia`, `Adultos`, `Niños`, `Total`, `Detalle`, `Fecha`), crea automáticamente la pestaña `Resumen` con fórmulas de totales, y mantiene `doGet()` privado (`{"ok":true,"status":"active"}`).
- `README.md`: guía de configuración y publicación.

---

## 3. Repositorio y conexión con Google Apps Script

**Usuario:**
> ¿A qué repositorio lo subiste?

**Asistente:**
Aclaró que hasta ese momento solo existía el repositorio local y ofreció crear `rdbergeruser-stack/CumpleAmbar` en GitHub.

**Usuario:**
Compartió la URL de la Web App de Google Apps Script:
`https://script.google.com/macros/s/AKfycbwCNZ9GZ8zhrApYV19mobZ4VBdIjcSf3iUgaWXLups-U2HcDatcroKYPILhNRWqtF9cTw/exec`

**Asistente:**
- Configuró `GOOGLE_SCRIPT_URL` en `index.html`.
- Creó el repositorio público https://github.com/rdbergeruser-stack/CumpleAmbar y subió los cambios.
- Activó GitHub Pages en https://rdbergeruser-stack.github.io/CumpleAmbar/.
- Detectó que la URL de Apps Script devolvía `403` por permisos de acceso y explicó cómo cambiar **"Quién tiene acceso"** a **"Cualquier persona"** en Google Apps Script.

---

## 4. Verificación y publicación en Vercel

**Usuario:**
Actualizó los permisos de la implementación de Apps Script y confirmó la URL.

**Asistente:**
Verificó que Google Apps Script devolvía `{"ok":true,"status":"active"}` (`HTTP 200`) y que GitHub Pages estaba online (`HTTP 200`).

**Usuario:**
> Subí el sitio acá https://cumpleambar.vercel.app/

**Asistente:**
Verificó que https://cumpleambar.vercel.app/ respondía `HTTP 200 OK`.

---

## 5. Archivo de conversación en Git

**Usuario:**
> Creá el archivo ese que guarda las conversaciones y subilo al git.

**Asistente:**
Creó este archivo (`CONVERSACION.md`) y lo subió al repositorio `rdbergeruser-stack/CumpleAmbar`.
