// Herramientas internas de Google Sheets para AlexDom104 (menú privado del propietario).
// Permite importar cierres CSV, configurar el PIN de moderador en PropertiesService
// y consultar el resumen consolidado sin exponer credenciales en el frontend.

function onOpen() {
  SpreadsheetApp.getUi().createMenu('AlexDom104')
    .addItem('Importar cierre de directo (CSV)', 'abrirImportadorTickets')
    .addItem('Configurar PIN de moderador', 'configurarPinModerador')
    .addItem('Ver resumen del sorteo activo', 'mostrarResumenSorteo')
    .addToUi();
}

function configurarPinModerador() {
  const ui = SpreadsheetApp.getUi();
  const resp = ui.prompt(
    'PIN de moderador (AlexDom104)',
    'Escribe una clave privada (mínimo 6 caracteres) para sincronizar tickets y registrar ganadores desde tickets.html. Se guarda únicamente en PropertiesService de este servidor.',
    ui.ButtonSet.OK_CANCEL
  );
  if (resp.getSelectedButton() !== ui.Button.OK) return;
  const pin = String(resp.getResponseText() || '').trim();
  if (pin.length < 6) {
    ui.alert('El PIN debe tener al menos 6 caracteres.');
    return;
  }
  PropertiesService.getScriptProperties().setProperty('ADMIN_PIN', pin);
  ui.alert('PIN guardado de forma segura en el servidor (PropertiesService).');
}

function mostrarResumenSorteo() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const cfg = leerConfigSorteo_(ss);
  const webMap = leerParticipantesSorteo_(cfg.ws, cfg.inicioDate);
  const tktMap = leerTicketsDirectos_(ss, cfg.inicioDate);
  const nicks = {};
  let totalWeb = 0, totalTickets = 0, totalDirecto = 0;

  Object.keys(webMap).forEach(function(k) {
    nicks[k] = true;
    totalWeb += webMap[k].puntosWeb;
  });
  Object.keys(tktMap).forEach(function(k) {
    nicks[k] = true;
    totalTickets += tktMap[k].ticketsDirecto;
    totalDirecto += tktMap[k].puntosDirecto;
  });

  const msg = [
    'Inicio: ' + (cfg.inicio || 'Sin configurar'),
    'Fin: ' + (cfg.fin || 'Sin configurar'),
    'Participantes únicos: ' + Object.keys(nicks).length,
    'Puntos web acumulados: ' + totalWeb,
    'Tickets de directo (!ticket): ' + totalTickets + ' (' + totalDirecto + ' pts)',
    'Total combinado: ' + (totalWeb + totalDirecto) + ' pts'
  ].join('\n');
  SpreadsheetApp.getUi().alert('Resumen de Sorteo · AlexDom104', msg, SpreadsheetApp.getUi().ButtonSet.OK);
}

function abrirImportadorTickets() {
  const html = HtmlService.createHtmlOutput(`
  <style>body{font:15px system-ui;background:#0a1224;color:white;padding:16px}
  input,button{display:block;margin:14px 0;max-width:100%}
  button{background:#ef5085;color:#fff;font-weight:700;border:none;border-radius:999px;padding:11px 20px;cursor:pointer}
  output{overflow-wrap:anywhere;color:#70ddd8;display:block;margin-top:10px}</style>
  <label>Selecciona el CSV de un directo cerrado (generado por tickets.html)
  <input id="csv" type="file" accept=".csv"></label>
  <button id="send">Importar tickets</button><output id="result"></output>
  <script>
  const button=document.getElementById('send'),message=document.getElementById('result');
  function finish(text){message.textContent=text;button.disabled=false}
  button.onclick=async()=>{
    const file=document.getElementById('csv').files[0];
    if(!file||file.size>1000000)return finish('Elige un CSV de hasta 1 MB.');
    button.disabled=true;
    try{
      google.script.run.withSuccessHandler(finish).withFailureHandler(e=>finish(e.message))
        .importarTickets(await file.text());
    }catch(e){finish(e.message)}
  };
  </script>`).setTitle('Tickets de Twitch');
  SpreadsheetApp.getUi().showSidebar(html);
}

function validarCierre_(rows) {
  if (rows.length < 2 || rows.shift().join(',') !== 'Directo,Nick,Tickets,Puntos') {
    throw Error('Encabezados no válidos. Esperado: Directo,Nick,Tickets,Puntos');
  }
  const id = rows[0][0], names = new Set();
  return rows.map((row, index) => {
    const [directo, nick, n, pts] = row;
    if (row.length !== 4 || !/^D[0-9]{13}$/.test(directo) || id !== directo ||
        !/^[a-z0-9_]{1,25}$/.test(nick) || names.has(nick) ||
        !/^[1-5]$/.test(n) || String(Number(n) * 2) !== pts) {
      throw Error('Revisa la fila ' + (index + 2));
    }
    names.add(nick);
    return [directo, nick, Number(n), Number(n) * 2, new Date(), 'Twitch'];
  });
}

function importarTickets(texto) {
  if (typeof texto !== 'string' || texto.length > 1000000) throw Error('CSV no válido.');
  const datos = validarCierre_(Utilities.parseCsv(texto.trim()));
  const lock = LockService.getDocumentLock();
  lock.waitLock(15000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName('TicketsDirectos') || book.insertSheet('TicketsDirectos');
    const header = ['Directo', 'Nick', 'Tickets', 'Puntos', 'Importado', 'Plataforma'];
    if (!sheet.getLastRow()) sheet.appendRow(header);
    const last = sheet.getLastRow();
    if (last > 1 && sheet.getRange(2, 1, last - 1, 1).createTextFinder(datos[0][0]).matchEntireCell(true).findNext()) {
      return 'Ya se importó este directo. No se agregaron filas.';
    }
    sheet.getRange(last + 1, 2, datos.length, 1).setNumberFormat('@');
    sheet.getRange(last + 1, 1, datos.length, 6).setValues(datos);
    SpreadsheetApp.flush();
    return 'Importación completa. Participantes: ' + datos.length;
  } finally {
    lock.releaseLock();
  }
}
