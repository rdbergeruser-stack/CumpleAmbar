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

---

## 6. Rediseño con la estética e información de la invitación

**Usuario:**
Compartió la invitación de Ámbar y un PDF con la paleta de colores y tipografías (`Bree Serif`, `Lilita One`, `Nunito Sans`, gama violeta/púrpura/lavanda/rosa lavanda) y pidió adaptar el sitio para que tenga la misma estética y la misma información.

**Asistente:**
Actualizó `index.html` con:
- Tipografías de Google Fonts (`Bree Serif` para "Ambar", `Lilita One` para títulos/encabezados y `Nunito Sans` para textos y controles) y la paleta exacta del PDF (`#55197F`, `#4C1175`, `#843998`, `#F9BDF1`, `#C391CD`, `#B067AD`, `#D6BFE3`, `#FCFAFC`).
- Fondo violeta con destellos, notas musicales y estrellas decorativas, cinta lavanda con el nombre **Ambar**, título **¡Cumple Acuático! 8 Años**, fecha **Sábado 16 de Enero · De 13 a 16 hrs**, lugar **Piedra Libre Eventos (Pascual Palma 857, Paraná, Entre Ríos)** con link directo a Google Maps, y recordatorio **Traer toalla y traje de baño**.
- Formulario de confirmación armonizado con la nueva paleta, manteniendo la conexión a Google Apps Script y el listado oculto.

---

## 7. Unificación sin scroll en celular y versión desktop (Opción 2)

**Usuario:**
Notó que en el celular había que scrollear para llegar al formulario, pidió pensar opciones compactas unificadas con vistas previas y eligió la **Opción 2** (una sola tarjeta 100% violeta estilo invitación interactiva), pidiendo también una versión similar para desktop.

**Asistente:**
Rediseñó `index.html` como una única tarjeta violeta interactiva:
- **En celular:** todo entra en una sola pantalla sin scroll (cabecera compacta con cinta **Ambar**, **¡Cumple Acuático! 8 Años**, fecha, dirección clickeable a Google Maps y *"Traer toalla y traje de baño"*, seguida directo del formulario con contadores **Adultos / Niños** siempre en 2 columnas y campo opcional de nombres desplegable).
- **En desktop (`>= 780px`):** la misma tarjeta violeta se expande en 2 columnas lado a lado (invitación a la izquierda, formulario a la derecha separados por una línea lavanda), también sin scroll.


