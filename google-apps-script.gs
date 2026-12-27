const SHEET_CONFIRMACIONES = "Confirmaciones";
const SHEET_RESUMEN = "Resumen";

function getOrCreateSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let sheet = ss.getSheetByName(SHEET_CONFIRMACIONES);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_CONFIRMACIONES);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Nombre / Familia", "Adultos", "Niños", "Total", "Detalle", "Fecha"]);
    sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  let resumen = ss.getSheetByName(SHEET_RESUMEN);
  if (!resumen) {
    resumen = ss.insertSheet(SHEET_RESUMEN);
    resumen.getRange("A1:B5").setValues([
      ["Métrica", "Cantidad"],
      ["Confirmaciones recibidas", `=COUNTA('${SHEET_CONFIRMACIONES}'!A2:A)`],
      ["Total adultos", `=SUM('${SHEET_CONFIRMACIONES}'!B2:B)`],
      ["Total niños", `=SUM('${SHEET_CONFIRMACIONES}'!C2:C)`],
      ["Total general", `=SUM('${SHEET_CONFIRMACIONES}'!D2:D)`]
    ]);
    resumen.getRange("A1:B1").setFontWeight("bold");
    resumen.getRange("A5:B5").setFontWeight("bold");
    resumen.autoResizeColumns(1, 2);
  }

  return sheet;
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

// No expone el listado de invitados por privacidad.
function doGet() {
  return jsonResponse({ ok: true, status: "active" });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const body = e.postData && e.postData.contents
      ? JSON.parse(e.postData.contents)
      : {};

    const nombre = String(body.nombre || "").trim();
    const adultos = parseInt(body.adultos, 10);
    const ninos = parseInt(body.ninos, 10);
    const detalle = String(body.detalle || "").trim();

    if (!nombre) {
      return jsonResponse({ ok: false, error: "Por favor ingresá un nombre o familia." });
    }

    if (isNaN(adultos) || adultos < 0 || adultos > 30 || isNaN(ninos) || ninos < 0 || ninos > 30) {
      return jsonResponse({ ok: false, error: "Las cantidades de adultos y niños no son válidas." });
    }

    const total = adultos + ninos;
    if (total < 1) {
      return jsonResponse({ ok: false, error: "Indicá al menos 1 persona (adulto o niño)." });
    }

    const sheet = getOrCreateSheets();
    const fecha = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone(),
      "dd/MM/yyyy HH:mm"
    );

    sheet.appendRow([nombre, adultos, ninos, total, detalle, fecha]);

    return jsonResponse({
      ok: true,
      confirmacion: { nombre, adultos, ninos, total, detalle, fecha }
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  } finally {
    lock.releaseLock();
  }
}
