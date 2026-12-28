// ══ AlexDom104 — Apps Script Unificado v2 (Seguro y Modular) ═══════════════
// Conserva 100 % de compatibilidad con servicios.html y sorteos.html:
//   GET  (sin action)               -> Estado y fechas del sorteo activo + ganadores públicos
//   GET  ?action=estado             -> Igual que arriba (explícito)
//   GET  ?action=consulta&nick=...  -> Consulta pública de puntos web + tickets de directo del usuario
//   GET  ?action=obs_publico        -> Resumen público seguro para OBS (sin correos ni datos privados)
//   GET  ?action=servicios          -> Catálogo de servicios (hoja 'Servicios')
//   GET  ?action=paquetes           -> Características de paquetes (hoja 'Paquetes')
//   POST { nick, puntos, plataformas } / action:'registrar_sorteo'
//                                   -> Registra participación con LockService, antiduplicados,
//                                      verificación de fechas activas y recálculo real de puntos.
//   POST { nombre, servicio, ... }  -> Registra cotización freelance (hoja 'Datos')
//   POST { action:'admin_*', pin }  -> Operaciones administrativas validadas contra ADMIN_PIN
//                                      en PropertiesService (nunca expuesto en frontend).
// ════════════════════════════════════════════════════════════════════════════

const ZONA_HORARIA_ = 'America/Mexico_City';
const PUNTOS_PLATAFORMAS_ = {
  'btn-twc': 10,
  'btn-yt':  10,
  'btn-tk':  10,
  'btn-fbs': 10,
  'btn-igs': 10,
  'btn-xtw': 10,
  'btn-kck': 10,
  'btn-dsc': 30,
  'btn-fbc': 30
};
const MAX_PUNTOS_WEB_ = 130;

function doGet(e) {
  const params = (e && e.parameter) || {};
  const action = String(params.action || '').trim().toLowerCase();

  if (action === 'servicios')   return responderServicios();
  if (action === 'paquetes')    return responderPaquetes();
  if (action === 'consulta')    return responderConsultaNick_(params.nick || '');
  if (action === 'obs_publico') return responderObsPublico_();

  // Sin action o action=estado -> estado y fechas del sorteo + historial público de ganadores
  return responderFechasSorteo();
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json({ ok: false, error: 'Solicitud vacía.' });
    }
    const data = JSON.parse(e.postData.contents);
    const action = String(data.action || '').trim().toLowerCase();

    // ── Operaciones administrativas validadas en servidor con PropertiesService ──
    if (action.indexOf('admin_') === 0) {
      return manejarAdminPost_(action, data);
    }

    // ── CASO 1: Registro público de SORTEO ──
    if (action === 'registrar_sorteo' || (data.nick && data.puntos !== undefined)) {
      return registrarParticipacionSorteo_(data);
    }

    // ── CASO 2: Cotización FREELANCE (conservado para servicios.html) ──
    if (data.nombre && data.servicio) {
      return registrarCotizacionFreelance_(data);
    }

    return json({ ok: false, error: 'Formato de datos no reconocido.' });
  } catch (err) {
    return json({ ok: false, error: err && err.message ? err.message : String(err) });
  }
}

// ── Helpers de saneamiento y seguridad ─────────────────────────────────────

function limpiarNick_(raw) {
  return String(raw || '').trim().replace(/^@+/, '').toLowerCase();
}

function esNickValido_(nick) {
  return /^[a-z0-9_]{1,25}$/.test(nick);
}

// Evita inyección de fórmulas (=, +, -, @) al escribir texto externo en Sheets
function textoSeguro_(val, maxLen) {
  let s = String(val === undefined || val === null ? '' : val).trim();
  if (maxLen && s.length > maxLen) s = s.slice(0, maxLen);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function leerConfigSorteo_(ss) {
  const ws = ss.getSheetByName('Sorteos');
  if (!ws) return { ws: null, inicioDate: null, finDate: null, inicio: null, fin: null, titulo: '', premio: '' };

  const valores = ws.getRange('B1:B4').getValues();
  const inicioRaw = valores[0][0];
  const finRaw = valores[1][0];
  const titulo = String(valores[2][0] || '').trim();
  const premio = String(valores[3][0] || '').trim();

  if (!inicioRaw || !finRaw) {
    return { ws: ws, inicioDate: null, finDate: null, inicio: null, fin: null, titulo: titulo, premio: premio };
  }

  const inicioDate = new Date(inicioRaw);
  const finDate = new Date(finRaw);
  if (isNaN(inicioDate.getTime()) || isNaN(finDate.getTime())) {
    return { ws: ws, inicioDate: null, finDate: null, inicio: null, fin: null, titulo: titulo, premio: premio };
  }

  const inicio = Utilities.formatDate(inicioDate, 'GMT-6', "yyyy-MM-dd'T'HH:mm:ss-06:00");
  const fin = Utilities.formatDate(finDate, 'GMT-6', "yyyy-MM-dd'T'HH:mm:ss-06:00");
  return { ws: ws, inicioDate: inicioDate, finDate: finDate, inicio: inicio, fin: fin, titulo: titulo, premio: premio };
}

function leerParticipantesSorteo_(ws, desdeFecha) {
  const mapa = {};
  if (!ws) return mapa;
  const lastRow = ws.getLastRow();
  if (lastRow < 2) return mapa;
  // Columnas D:H -> D=Fecha, E=Nick, F=Estado, G=Puntos, H=Plataformas
  const rows = ws.getRange(2, 4, lastRow - 1, 5).getValues();
  for (let i = 0; i < rows.length; i++) {
    const fechaRaw = rows[i][0];
    const nick = limpiarNick_(rows[i][1]);
    const estado = String(rows[i][2] || '').trim().toLowerCase();
    const pts = Number(rows[i][3]) || 0;
    const plats = String(rows[i][4] || '').trim();
    if (!nick || estado === 'anulado' || estado === 'baneado') continue;
    if (desdeFecha && fechaRaw) {
      const f = new Date(fechaRaw);
      if (!isNaN(f.getTime()) && f.getTime() < desdeFecha.getTime() - 86400000) continue;
    }
    if (!mapa[nick]) {
      mapa[nick] = { nick: nick, puntosWeb: 0, plataformas: plats, fecha: fechaRaw || null };
    }
    // Si existían duplicados históricos, tomamos el mayor puntaje válido sin duplicar entradas
    if (pts > mapa[nick].puntosWeb) {
      mapa[nick].puntosWeb = Math.min(pts, MAX_PUNTOS_WEB_);
      mapa[nick].plataformas = plats;
    }
  }
  return mapa;
}

function leerTicketsDirectos_(ss, desdeFecha) {
  const mapa = {};
  const sheet = ss.getSheetByName('TicketsDirectos');
  if (!sheet) return mapa;
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return mapa;
  const cols = Math.min(sheet.getLastColumn(), 6);
  const rows = sheet.getRange(2, 1, lastRow - 1, cols).getValues();
  for (let i = 0; i < rows.length; i++) {
    const directo = String(rows[i][0] || '').trim();
    const nick = limpiarNick_(rows[i][1]);
    const tickets = Math.max(0, Math.min(5, Number(rows[i][2]) || 0));
    const puntos = Number(rows[i][3]) || tickets * 2;
    const importado = rows[i][4] || null;
    const plataforma = cols >= 6 ? String(rows[i][5] || 'Twitch').trim() : 'Twitch';
    if (!nick || !tickets) continue;
    if (desdeFecha && importado) {
      const f = new Date(importado);
      if (!isNaN(f.getTime()) && f.getTime() < desdeFecha.getTime() - 86400000) continue;
    }
    if (!mapa[nick]) {
      mapa[nick] = { nick: nick, ticketsDirecto: 0, puntosDirecto: 0, plataforma: plataforma, directos: [] };
    }
    mapa[nick].ticketsDirecto += tickets;
    mapa[nick].puntosDirecto += puntos;
    mapa[nick].directos.push({ directo: directo, tickets: tickets, puntos: puntos, plataforma: plataforma });
  }
  return mapa;
}

function leerGanadoresPublicos_(ss) {
  const sheet = ss.getSheetByName('Ganadores');
  if (!sheet) return [];
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  const rows = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
  const out = [];
  for (let i = rows.length - 1; i >= 0 && out.length < 15; i--) {
    const fechaRaw = rows[i][0];
    const sorteo = String(rows[i][1] || '').trim();
    const nick = limpiarNick_(rows[i][2]);
    const plataforma = String(rows[i][3] || 'Twitch').trim();
    const puntos = Number(rows[i][4]) || 0;
    const estado = String(rows[i][5] || 'Anunciado').trim();
    if (!nick) continue;
    out.push({
      fecha: fechaRaw ? Utilities.formatDate(new Date(fechaRaw), ZONA_HORARIA_, 'yyyy-MM-dd') : '',
      sorteo: sorteo,
      nick: nick,
      plataforma: plataforma,
      puntos: puntos,
      estado: estado
    });
  }
  return out;
}

// ── GET: Estado del sorteo (100 % retrocompatible con { inicio, fin }) ─────
function responderFechasSorteo() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const cfg = leerConfigSorteo_(ss);
    const ganadores = leerGanadoresPublicos_(ss);

    if (!cfg.inicio || !cfg.fin) {
      return json({
        ok: true,
        inicio: null,
        fin: null,
        estado: 'sin_sorteo',
        activo: false,
        titulo: cfg.titulo,
        premio: cfg.premio,
        participantes: 0,
        ganadores: ganadores
      });
    }

    const ahora = Date.now();
    const activo = ahora >= cfg.inicioDate.getTime() && ahora <= cfg.finDate.getTime();
    const estado = ahora < cfg.inicioDate.getTime() ? 'proximo' : (ahora > cfg.finDate.getTime() ? 'terminado' : 'activo');

    const webMap = leerParticipantesSorteo_(cfg.ws, cfg.inicioDate);
    const tktMap = leerTicketsDirectos_(ss, cfg.inicioDate);
    const nicks = {};
    Object.keys(webMap).forEach(function(k) { nicks[k] = true; });
    Object.keys(tktMap).forEach(function(k) { nicks[k] = true; });

    return json({
      ok: true,
      inicio: cfg.inicio,
      fin: cfg.fin,
      estado: estado,
      activo: activo,
      titulo: cfg.titulo,
      premio: cfg.premio,
      participantes: Object.keys(nicks).length,
      ganadores: ganadores
    });
  } catch (err) {
    Logger.log('Error en responderFechasSorteo: ' + err);
    return json({ ok: false, inicio: null, fin: null, estado: 'error' });
  }
}

// ── GET ?action=consulta&nick=usuario (Consulta pública privada por nick) ──
function responderConsultaNick_(rawNick) {
  const nick = limpiarNick_(rawNick);
  if (!esNickValido_(nick)) {
    return json({ ok: false, error: 'Escribe un usuario válido de Twitch sin @ (letras, números y guion bajo).' });
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const cfg = leerConfigSorteo_(ss);
  // Si hay sorteo activo, filtramos al periodo actual; si ya terminó, consultamos el último periodo registrado.
  const desde = cfg.inicioDate || null;
  const webMap = leerParticipantesSorteo_(cfg.ws, desde);
  const tktMap = leerTicketsDirectos_(ss, desde);

  const web = webMap[nick] || null;
  const tkt = tktMap[nick] || null;
  const puntosWeb = web ? web.puntosWeb : 0;
  const ticketsDirecto = tkt ? tkt.ticketsDirecto : 0;
  const puntosDirecto = tkt ? tkt.puntosDirecto : 0;
  const puntosTotales = puntosWeb + puntosDirecto;

  return json({
    ok: true,
    encontrado: !!(web || tkt),
    nick: nick,
    registradoWeb: !!web,
    puntosWeb: puntosWeb,
    ticketsDirecto: ticketsDirecto,
    puntosDirecto: puntosDirecto,
    puntosTotales: puntosTotales,
    directosContados: tkt ? tkt.directos.length : 0,
    sorteoInicio: cfg.inicio,
    sorteoFin: cfg.fin
  });
}

// ── GET ?action=obs_publico (Resumen seguro para OBS Overlay) ──────────────
function responderObsPublico_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const cfg = leerConfigSorteo_(ss);
  const desde = cfg.inicioDate || null;
  const webMap = leerParticipantesSorteo_(cfg.ws, desde);
  const tktMap = leerTicketsDirectos_(ss, desde);
  const combinado = {};

  Object.keys(webMap).forEach(function(k) {
    combinado[k] = { nick: k, tickets: 0, points: webMap[k].puntosWeb };
  });
  Object.keys(tktMap).forEach(function(k) {
    if (!combinado[k]) combinado[k] = { nick: k, tickets: 0, points: 0 };
    combinado[k].tickets += tktMap[k].ticketsDirecto;
    combinado[k].points += tktMap[k].puntosDirecto;
  });

  const lista = Object.keys(combinado)
    .map(function(k) { return combinado[k]; })
    .sort(function(a, b) { return b.points - a.points || a.nick.localeCompare(b.nick); });

  const totalTickets = lista.reduce(function(acc, x) { return acc + x.tickets; }, 0);
  const totalPoints = lista.reduce(function(acc, x) { return acc + x.points; }, 0);
  const ganadores = leerGanadoresPublicos_(ss);

  return json({
    ok: true,
    totalUsers: lista.length,
    totalTickets: totalTickets,
    totalPoints: totalPoints,
    top: lista.slice(0, 8),
    ultimoGanador: ganadores.length ? ganadores[0] : null
  });
}

// ── POST público: Registro de participación en Sorteo (antiduplicados + anti-trampa) ──
function registrarParticipacionSorteo_(data) {
  const nick = limpiarNick_(data.nick);
  if (!esNickValido_(nick)) {
    return json({ ok: false, error: 'Usuario de Twitch no válido (usa solo letras, números y _, sin @).' });
  }

  // Recalcular puntos en servidor a partir de plataformas válidas (evita alteración en frontend)
  const rawPlats = String(data.plataformas || '')
    .split(',')
    .map(function(s) { return s.trim(); })
    .filter(Boolean);
  const vistas = {};
  const validas = [];
  let puntosValidados = 0;
  for (let i = 0; i < rawPlats.length; i++) {
    const pid = rawPlats[i];
    if (Object.prototype.hasOwnProperty.call(PUNTOS_PLATAFORMAS_, pid) && !vistas[pid]) {
      vistas[pid] = true;
      validas.push(pid);
      puntosValidados += PUNTOS_PLATAFORMAS_[pid];
    }
  }
  if (puntosValidados <= 0) {
    return json({ ok: false, error: 'Debes completar al menos una actividad válida antes de participar.' });
  }

  const lock = LockService.getDocumentLock();
  lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const cfg = leerConfigSorteo_(ss);
    if (!cfg.ws) {
      return json({ ok: false, error: "No existe la hoja 'Sorteos'." });
    }
    const ahora = Date.now();
    if (!cfg.inicioDate || !cfg.finDate || ahora < cfg.inicioDate.getTime() || ahora > cfg.finDate.getTime()) {
      return json({ ok: false, error: 'No hay un sorteo activo en este momento.' });
    }

    // Antiduplicados en campaña vigente
    const existentes = leerParticipantesSorteo_(cfg.ws, cfg.inicioDate);
    if (existentes[nick]) {
      return json({
        ok: false,
        duplicate: true,
        error: 'El usuario @' + nick + ' ya está registrado en este sorteo (' + existentes[nick].puntosWeb + ' pts).'
      });
    }

    // Escribir respetando D:H (A, B, C reservados para configuración A1:B4)
    const nextRow = Math.max(cfg.ws.getLastRow() + 1, 2);
    cfg.ws.getRange(nextRow, 5, 1, 1).setNumberFormat('@');
    cfg.ws.getRange(nextRow, 4, 1, 5).setValues([[
      new Date(),
      nick,
      'Validado',
      puntosValidados,
      validas.join(', ')
    ]]);
    SpreadsheetApp.flush();

    return json({
      ok: true,
      result: 'success',
      nick: nick,
      puntos: puntosValidados,
      plataformas: validas
    });
  } finally {
    lock.releaseLock();
  }
}

// ── POST público: Cotización freelance (conservado para servicios.html) ────
function registrarCotizacionFreelance_(data) {
  const lock = LockService.getDocumentLock();
  lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let ws = ss.getSheetByName('Datos');
    if (!ws) {
      ws = ss.insertSheet('Datos');
      ws.appendRow(['Fecha', 'Nombre Completo', 'WhatsApp / Teléfono', 'Correo Electrónico', 'Servicio(s) Solicitado(s)', 'Mensaje', 'Estado']);
    }
    ws.appendRow([
      textoSeguro_(data.fecha || new Date().toLocaleString('es-MX'), 80),
      textoSeguro_(data.nombre, 140),
      textoSeguro_(data.telefono || '', 60),
      textoSeguro_(data.correo || '', 140),
      textoSeguro_(data.servicio, 2000),
      textoSeguro_(data.mensaje || '', 2000),
      'Pendiente'
    ]);
    SpreadsheetApp.flush();
    return json({ ok: true, result: 'success' });
  } finally {
    lock.releaseLock();
  }
}

// ── POST administrativo validado en servidor (PropertiesService ADMIN_PIN) ─
function verificarPinAdmin_(pin) {
  const esperado = PropertiesService.getScriptProperties().getProperty('ADMIN_PIN');
  if (!esperado) {
    return { ok: false, error: 'PIN de moderador aún no configurado. Configúralo desde el menú AlexDom104 en Google Sheets.' };
  }
  if (!pin || String(pin).trim() !== String(esperado).trim()) {
    return { ok: false, error: 'PIN de moderador incorrecto.' };
  }
  return { ok: true };
}

function manejarAdminPost_(action, data) {
  const check = verificarPinAdmin_(data.pin);
  if (!check.ok) return json(check);

  if (action === 'admin_verify') {
    return json({ ok: true, message: 'Sesión de moderador verificada.' });
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const cfg = leerConfigSorteo_(ss);

  if (action === 'admin_pool') {
    const webMap = leerParticipantesSorteo_(cfg.ws, cfg.inicioDate);
    const tktMap = leerTicketsDirectos_(ss, cfg.inicioDate);
    const combinado = {};
    Object.keys(webMap).forEach(function(k) {
      combinado[k] = { nick: k, puntosWeb: webMap[k].puntosWeb, ticketsDirecto: 0, puntosDirecto: 0, plataforma: 'Twitch' };
    });
    Object.keys(tktMap).forEach(function(k) {
      if (!combinado[k]) combinado[k] = { nick: k, puntosWeb: 0, ticketsDirecto: 0, puntosDirecto: 0, plataforma: tktMap[k].plataforma };
      combinado[k].ticketsDirecto += tktMap[k].ticketsDirecto;
      combinado[k].puntosDirecto += tktMap[k].puntosDirecto;
      combinado[k].plataforma = tktMap[k].plataforma || combinado[k].plataforma;
    });
    const lista = Object.keys(combinado).map(function(k) {
      const r = combinado[k];
      r.puntosTotales = r.puntosWeb + r.puntosDirecto;
      return r;
    }).sort(function(a, b) { return b.puntosTotales - a.puntosTotales || a.nick.localeCompare(b.nick); });

    return json({ ok: true, participantes: lista, ganadores: leerGanadoresPublicos_(ss) });
  }

  if (action === 'admin_import_stream') {
    const directoId = String(data.directoId || '').trim();
    const registros = Array.isArray(data.registros) ? data.registros : [];
    if (!/^D[0-9]{13}$/.test(directoId)) {
      return json({ ok: false, error: 'ID de directo no válido.' });
    }
    if (!registros.length || registros.length > 500) {
      return json({ ok: false, error: 'Lista de registros vacía o fuera de rango.' });
    }
    const vistos = {};
    const filas = [];
    for (let i = 0; i < registros.length; i++) {
      const r = registros[i] || {};
      const nick = limpiarNick_(r.nick);
      const tkt = Number(r.tickets);
      const plat = textoSeguro_(r.plataforma || 'Twitch', 24);
      if (!esNickValido_(nick) || vistos[nick] || !Number.isInteger(tkt) || tkt < 1 || tkt > 5) {
        return json({ ok: false, error: 'Registro inválido en posición ' + (i + 1) + '.' });
      }
      vistos[nick] = true;
      filas.push([directoId, nick, tkt, tkt * 2, new Date(), plat]);
    }

    const lock = LockService.getDocumentLock();
    lock.waitLock(15000);
    try {
      const sheet = ss.getSheetByName('TicketsDirectos') || ss.insertSheet('TicketsDirectos');
      const header = ['Directo', 'Nick', 'Tickets', 'Puntos', 'Importado', 'Plataforma'];
      if (!sheet.getLastRow()) sheet.appendRow(header);
      const last = sheet.getLastRow();
      if (last > 1 && sheet.getRange(2, 1, last - 1, 1).createTextFinder(directoId).matchEntireCell(true).findNext()) {
        return json({ ok: false, duplicate: true, error: 'Este directo (' + directoId + ') ya fue sincronizado anteriormente.' });
      }
      sheet.getRange(last + 1, 2, filas.length, 1).setNumberFormat('@');
      sheet.getRange(last + 1, 1, filas.length, 6).setValues(filas);
      SpreadsheetApp.flush();
      return json({ ok: true, importados: filas.length, directoId: directoId });
    } finally {
      lock.releaseLock();
    }
  }

  if (action === 'admin_record_winner') {
    const nick = limpiarNick_(data.nick);
    if (!esNickValido_(nick)) return json({ ok: false, error: 'Nick de ganador no válido.' });
    const lock = LockService.getDocumentLock();
    lock.waitLock(15000);
    try {
      const sheet = ss.getSheetByName('Ganadores') || ss.insertSheet('Ganadores');
      if (!sheet.getLastRow()) {
        sheet.appendRow(['Fecha', 'Sorteo', 'Nick', 'Plataforma', 'Puntos', 'Estado']);
      }
      const nextRow = sheet.getLastRow() + 1;
      sheet.getRange(nextRow, 3, 1, 1).setNumberFormat('@');
      sheet.getRange(nextRow, 1, 1, 6).setValues([[
        new Date(),
        textoSeguro_(data.sorteo || cfg.titulo || 'Sorteo AlexDom104', 100),
        nick,
        textoSeguro_(data.plataforma || 'Twitch', 24),
        Math.max(0, Number(data.puntos) || 0),
        textoSeguro_(data.estado || 'Anunciado', 40)
      ]]);
      SpreadsheetApp.flush();
      return json({ ok: true, nick: nick });
    } finally {
      lock.releaseLock();
    }
  }

  return json({ ok: false, error: 'Acción administrativa no reconocida.' });
}

// ── ?action=servicios (sin cambios para servicios.html) ────────────────────
function responderServicios() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const ws = ss.getSheetByName('Servicios');
    if (!ws) return json({ ok: false, error: "No existe la hoja 'Servicios'" });

    const lastRow = ws.getLastRow();
    if (lastRow < 2) return json({ ok: true, servicios: [] });

    const data = ws.getRange(2, 1, lastRow - 1, 9).getValues();
    const servicios = [];

    data.forEach(function(row) {
      const catId   = String(row[0] || '').trim();
      const catName = String(row[1] || '').trim();
      const nombre  = String(row[2] || '').trim();
      const desc    = String(row[3] || '').trim();
      const precio  = String(row[4] || '').trim();
      const visible = String(row[7] || '').trim();
      const esPaq   = String(row[8] || '').trim();

      if (!nombre) return;
      if (!catName && !precio) return;

      servicios.push({
        catId:     catId,
        categoria: catName,
        nombre:    nombre,
        desc:      desc,
        precio:    precio,
        visible:   !/^no$/i.test(visible),
        esPaquete: /^s[ií]$/i.test(esPaq)
      });
    });

    return json({ ok: true, servicios: servicios });
  } catch (err) {
    return json({ ok: false, error: err.message });
  }
}

// ── ?action=paquetes (sin cambios para servicios.html) ─────────────────────
function responderPaquetes() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const ws = ss.getSheetByName('Paquetes');
    if (!ws) return json({ ok: false, error: "No existe la hoja 'Paquetes'" });

    const lastRow = ws.getLastRow();
    if (lastRow < 4) return json({ ok: true, paquetes: {} });

    const data = ws.getRange(4, 1, lastRow - 3, 6).getValues();
    const paquetes = {};

    data.forEach(function(row) {
      const pid     = String(row[0] || '').trim();
      const texto   = String(row[2] || '').trim();
      const tipo    = String(row[3] || '').trim();
      const negrita = String(row[4] || '').trim();
      const nuevo   = String(row[5] || '').trim();

      if (!pid || !texto) return;
      if (!paquetes[pid]) paquetes[pid] = [];

      paquetes[pid].push({
        texto:   texto,
        tipo:    tipo,
        negrita: negrita || null,
        nuevo:   /^s[ií]$/i.test(nuevo) || nuevo === '1' || nuevo.toLowerCase() === 'true'
      });
    });

    return json({ ok: true, paquetes: paquetes });
  } catch (err) {
    return json({ ok: false, error: err.message });
  }
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
