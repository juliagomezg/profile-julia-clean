// Apps Script para la lista "Avísame cuando salga" del libro.
// Pegar en Extensiones → Apps Script de la hoja de Google y publicar como app web.
// En Configuración del proyecto → Propiedades del script, agregar WAITLIST_SECRET
// con el mismo valor que la variable de entorno en Vercel.
// Tras cambiar este código: Implementar → Gestionar implementaciones → editar →
// Versión: nueva versión. Así la URL /exec se mantiene igual.

// Tope total de correos nuevos por hora, sin importar desde dónde lleguen.
// Frena a quien cambie de IP para saltarse el límite del firewall de Vercel.
var MAX_NEW_PER_HOUR = 50;

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('WAITLIST_SECRET');
    if (!secret || data.secret !== secret) return json({ ok: false, error: 'unauthorized' });

    var email = String(data.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ ok: false, error: 'invalid' });

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      if (sheet.getLastRow() === 0) sheet.appendRow(['Fecha', 'Correo', 'Origen']);
      // Evita duplicados
      var existing = sheet.getLastRow() > 1
        ? sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues().map(function (r) { return r[0]; })
        : [];
      if (existing.indexOf(email) === -1) {
        var cache = CacheService.getScriptCache();
        var key = 'nuevos_' + Math.floor(Date.now() / 3600000);
        var count = Number(cache.get(key) || 0);
        if (count >= MAX_NEW_PER_HOUR) return json({ ok: false, error: 'rate_limited' });
        sheet.appendRow([new Date(), email, data.source || '']);
        cache.put(key, String(count + 1), 3600);
      }
    } finally {
      lock.releaseLock();
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
