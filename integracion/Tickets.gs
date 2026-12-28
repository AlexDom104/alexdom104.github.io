// Añadir como archivo nuevo en el proyecto vinculado a la hoja.
// No sustituye doGet, doPost ni las funciones de cotizaciones.
function onOpen() {
  SpreadsheetApp.getUi().createMenu('AlexDom104')
    .addItem('Importar cierre de directo', 'abrirImportadorTickets')
    .addToUi();
}

function abrirImportadorTickets() {
  const html = HtmlService.createHtmlOutput(`
  <style>body{font:16px system-ui;background:#262626;color:white;padding:16px}
  input,button{display:block;margin:16px 0;max-width:100%}
  button{background:#70DDD8;border:none;border-radius:20px;padding:12px 20px}
  output{overflow-wrap:anywhere}</style>
  <label>Selecciona el CSV de un directo cerrado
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
  if (rows.length<2 || rows.shift().join(',')!=='Directo,Nick,Tickets,Puntos') throw Error('Encabezados no válidos.');
  const id=rows[0][0], names=new Set();
  return rows.map((row,index)=>{
    const [directo,nick,n,pts]=row;
    if (row.length!==4 || !/^D[0-9]{13}$/.test(directo) || id!==directo ||
        !/^[a-z0-9_]{1,25}$/.test(nick) || names.has(nick) ||
        !/^[1-5]$/.test(n) || String(Number(n)*2)!==pts) throw Error('Revisa la fila '+(index+2));
    names.add(nick);
    return [directo,nick,Number(n),Number(n)*2,new Date()];
  });
}

function importarTickets(texto) {
  if (typeof texto!=='string'||texto.length>1000000) throw Error('CSV no válido.');
  const datos=validarCierre_(Utilities.parseCsv(texto.trim()));
  const lock=LockService.getDocumentLock();
  lock.waitLock(15000);
  try {
    const book=SpreadsheetApp.getActiveSpreadsheet();
    const sheet=book.getSheetByName('TicketsDirectos')||book.insertSheet('TicketsDirectos');
    const header=['Directo','Nick','Tickets','Puntos','Importado'];
    if (!sheet.getLastRow()) sheet.appendRow(header);
    if (sheet.getRange(1,1,1,5).getValues()[0].join('|')!==header.join('|')) throw Error('Revisa los encabezados de TicketsDirectos.');
    const last=sheet.getLastRow();
    if (last>1 && sheet.getRange(2,1,last-1,1).createTextFinder(datos[0][0]).matchEntireCell(true).findNext())
      return 'Ya se importó este directo. No se agregaron filas.';
    sheet.getRange(last+1,2,datos.length,1).setNumberFormat('@');
    sheet.getRange(last+1,1,datos.length,5).setValues(datos);
    SpreadsheetApp.flush();
    return 'Importación completa. Participantes: '+datos.length;
  } finally {lock.releaseLock()}
}
