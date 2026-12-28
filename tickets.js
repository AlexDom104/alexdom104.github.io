'use strict';
(() => {
  const field = id => document.getElementById(id);
  const KEY = 'alexdom104.directos.v1';
  const OBS_KEY = 'alexdom104.obs.raffle.v1';
  const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('alexdom104_raffle_obs') : null;
  const statusText = text => { field('notice').textContent = text; };

  let sessions = [];
  let selected = 0;
  let saved = null;
  let spinning = false;

  const session = () => sessions[selected];

  function publishObs(extra = {}) {
    const s = session();
    if (!s) return;
    const entries = Object.entries(s.counts)
      .map(([nick, count]) => ({
        nick,
        tickets: count,
        points: count * 2,
        platform: (s.platforms && s.platforms[nick]) || 'Twitch'
      }))
      .sort((a, b) => b.points - a.points || a.nick.localeCompare(b.nick));
    const payload = {
      sessionId: s.id,
      closed: !!s.closed,
      totalUsers: entries.length,
      totalTickets: entries.reduce((acc, x) => acc + x.tickets, 0),
      totalPoints: entries.reduce((acc, x) => acc + x.points, 0),
      top: entries.slice(0, 8),
      winners: s.winners || [],
      state: extra.state || 'idle', // 'idle' | 'spinning' | 'winner'
      currentName: extra.currentName || '',
      currentPlatform: extra.currentPlatform || '',
      ts: Date.now()
    };
    try { localStorage.setItem(OBS_KEY, JSON.stringify(payload)); } catch {}
    try { channel?.postMessage(payload); } catch {}
  }

  function save(change) {
    try {
      if (localStorage.getItem(KEY) !== saved) {
        return statusText('Hay cambios en otra pestaña. Recarga antes de continuar.');
      }
      const next = JSON.parse(JSON.stringify(sessions));
      change(next);
      const data = JSON.stringify(next);
      localStorage.setItem(KEY, data);
      saved = data;
      sessions = next;
      render();
      publishObs();
    } catch {
      statusText('No se pudo guardar. Comprueba el almacenamiento del navegador.');
    }
  }

  function create() {
    const id = 'D' + Date.now();
    save(list => list.unshift({ id, closed: false, counts: {}, platforms: {}, winners: [] }));
  }

  function update(nick, delta, platform) {
    if (!session() || session().closed || !/^[a-z0-9_]{1,25}$/.test(nick)) return;
    const count = (Object.hasOwn(session().counts, nick) ? session().counts[nick] : 0) + delta;
    if (count > 5 || count < 0) return statusText('Límite de 5 tickets por persona en cada directo.');
    statusText('@' + nick + ' · ' + count + ' de 5 tickets (' + (count * 2) + ' pts)');
    save(list => {
      const s = list[selected];
      if (!s.platforms) s.platforms = {};
      if (!s.winners) s.winners = [];
      if (count) {
        Object.defineProperty(s.counts, nick, { value: count, enumerable: true, configurable: true });
        if (platform || !s.platforms[nick]) s.platforms[nick] = platform || 'Twitch';
      } else {
        delete s.counts[nick];
        delete s.platforms[nick];
      }
    });
  }

  function secureRandomInt(max) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] % max;
  }

  function renderWinners() {
    const box = field('winners-list');
    const s = session();
    const list = (s && s.winners) || [];
    box.replaceChildren();
    if (!list.length) return;
    const head = document.createElement('small');
    head.style.cssText = 'color:#70ddd8;font-weight:700;text-transform:uppercase;letter-spacing:.08em';
    head.textContent = 'Historial de ganadores (este directo)';
    box.append(head);
    list.forEach((w, idx) => {
      const row = document.createElement('div');
      row.className = 'tk-win-item';
      row.innerHTML = '<span><strong>#' + (idx + 1) + ' @' + w.nick + '</strong> <span class="tk-plat">' + (w.platform || 'Twitch') + '</span></span><small style="color:#b9cadf">' + w.points + ' pts · ' + w.time + '</small>';
      box.append(row);
    });
  }

  function render() {
    const s = session();
    if (!s) return;
    const filter = (field('filter-nick').value || '').trim().toLowerCase().replace(/^@/, '');
    const allEntries = Object.entries(s.counts);
    const entries = allEntries.filter(([name]) => !filter || name.includes(filter));

    field('sessions').replaceChildren(...sessions.map((item, i) => new Option(
      new Date(Number(item.id.slice(1))).toLocaleString('es-MX') + (item.closed ? ' · Cerrado' : ' · Abierto'), i
    )));
    field('sessions').value = selected;
    field('redeem').style.display = s.closed ? 'none' : 'flex';
    field('closeSession').disabled = s.closed;
    field('start').disabled = sessions.some(item => !item.closed);
    field('download').disabled = !allEntries.length || !s.closed;

    const sum = allEntries.reduce((acc, [, n]) => acc + n, 0);
    field('stat-users').textContent = allEntries.length;
    field('stat-tickets').textContent = sum;
    field('stat-points').textContent = sum * 2;
    field('summary').textContent = allEntries.length
      ? `${allEntries.length} participantes · ${sum} tickets · ${sum * 2} puntos`
      : 'Sin tickets registrados en este directo';

    field('spin-btn').disabled = !allEntries.length || spinning;
    if (field('clear-winners')) field('clear-winners').disabled = !((s.winners && s.winners.length) || false) || spinning;
    if (!allEntries.length && !spinning) {
      field('wheel-name').textContent = 'Listo para sortear';
      field('wheel-sub').textContent = 'Registra participantes para activar la ruleta';
    }

    const rows = field('rows');
    rows.replaceChildren();
    entries
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .forEach(([name, num]) => {
        const row = document.createElement('div');
        row.className = 'tk-row';
        const plat = (s.platforms && s.platforms[name]) || 'Twitch';
        const who = document.createElement('div');
        who.className = 'tk-who';
        who.innerHTML = '<strong>@' + name + '<span class="tk-plat">' + plat + '</span></strong><small>' + num + '/5 tickets · ' + (num * 2) + ' pts</small>';
        row.append(who);
        if (!s.closed) {
          for (const delta of [-1, 1]) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = delta === 1 ? '+1' : '−1';
            btn.disabled = delta === 1 && num === 5;
            btn.onclick = () => update(name, delta, plat);
            row.append(btn);
          }
        }
        rows.append(row);
      });

    renderWinners();
  }

  // Sorteo ponderado animado
  field('spin-btn').onclick = () => {
    const s = session();
    if (!s || spinning) return;
    const excludePrev = field('exclude-prev').checked;
    const prevSet = new Set(((s.winners || []).map(w => w.nick)));
    const pool = [];
    for (const [nick, count] of Object.entries(s.counts)) {
      if (excludePrev && prevSet.has(nick)) continue;
      const weight = count * 2;
      for (let k = 0; k < weight; k++) pool.push(nick);
    }
    if (!pool.length) {
      statusText('No quedan participantes elegibles. Desmarca "Excluir ya ganadores" si deseas repetir.');
      return;
    }

    const winnerNick = pool[secureRandomInt(pool.length)];
    const winnerPlat = (s.platforms && s.platforms[winnerNick]) || 'Twitch';
    const winnerPts = (s.counts[winnerNick] || 0) * 2;
    const uniqueNames = [...new Set(pool)];

    spinning = true;
    field('spin-btn').disabled = true;
    const wheelBox = field('wheel-box');
    const wheelName = field('wheel-name');
    const wheelSub = field('wheel-sub');
    wheelBox.classList.add('spinning');
    wheelSub.textContent = 'Girando ruleta ponderada…';

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalTicks = reduced ? 1 : 24;
    let tick = 0;

    const stepTick = () => {
      tick++;
      if (tick < totalTicks) {
        const preview = uniqueNames[secureRandomInt(uniqueNames.length)];
        wheelName.textContent = '@' + preview;
        publishObs({ state: 'spinning', currentName: '@' + preview, currentPlatform: (s.platforms && s.platforms[preview]) || 'Twitch' });
        setTimeout(stepTick, 55 + tick * 9);
      } else {
        spinning = false;
        wheelBox.classList.remove('spinning');
        wheelName.textContent = '🎉 @' + winnerNick;
        wheelSub.textContent = `Ganador elegido · ${winnerPlat} · ${winnerPts} puntos (${pool.length} boletos en tómbola)`;
        const time = new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
        save(list => {
          if (!list[selected].winners) list[selected].winners = [];
          list[selected].winners.unshift({ nick: winnerNick, platform: winnerPlat, points: winnerPts, time });
        });
        publishObs({ state: 'winner', currentName: '@' + winnerNick, currentPlatform: `${winnerPlat} · ${winnerPts} pts` });
        statusText('Ganador seleccionado: @' + winnerNick);
      }
    };
    stepTick();
  };

  if (field('clear-winners')) {
    field('clear-winners').onclick = () => {
      if (spinning) return;
      save(list => { list[selected].winners = []; });
      field('wheel-name').textContent = 'Listo para sortear';
      field('wheel-sub').textContent = 'Historial de ganadores limpiado';
      publishObs({ state: 'idle', currentName: '', currentPlatform: '' });
      statusText('Historial de ganadores y banner de overlay limpiados.');
    };
  }

  field('redeem').onsubmit = e => {
    e.preventDefault();
    const nick = field('nick').value.replace(/^@/, '').trim().toLowerCase();
    const plat = field('platform').value;
    update(nick, 1, plat);
    field('nick').select();
  };

  field('filter-nick').oninput = render;
  field('sessions').onchange = e => { selected = Number(e.target.value); statusText(''); render(); publishObs(); };
  field('start').onclick = () => { selected = 0; statusText(''); create(); };

  field('closeSession').onclick = () => {
    if (confirm('¿Cerrar el directo? Ya no podrás modificar sus canjes y se habilitará el CSV para Tickets.gs.')) {
      statusText('Directo cerrado. Descarga el CSV para importarlo en Google Sheets.');
      save(list => { list[selected].closed = true; });
    }
  };

  // Mantiene exactamente el formato de 4 columnas requerido por integracion/Tickets.gs
  field('download').onclick = () => {
    const s = session();
    const csv = ['Directo,Nick,Tickets,Puntos', ...Object.entries(s.counts).map(([nick, n]) => [s.id, nick, n, n * 2].join(','))].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = s.id + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const obsFull = new URL('overlay-sorteo.html?mode=all', location.href).href;
  field('obs-url').textContent = obsFull;
  field('copy-obs').onclick = async () => {
    try { await navigator.clipboard.writeText(obsFull); statusText('URL del overlay OBS copiada.'); }
    catch { statusText(obsFull); }
  };

  // ── Sincronización administrativa opcional validada en servidor (PropertiesService ADMIN_PIN) ──
  const cloudMsg = text => { if (field('cloud-notice')) field('cloud-notice').textContent = text; };
  const apiUrl = () => (typeof ALEXDOM_STREAMS !== 'undefined' && ALEXDOM_STREAMS.liveConfig?.raffleScriptUrl)
    ? ALEXDOM_STREAMS.liveConfig.raffleScriptUrl
    : 'https://script.google.com/macros/s/AKfycbzego9LHriTVIDVYrvBgODWfrr6pRc0VMbKbCQ-1GB4FYGXBrEa4_yDQRdmPc0qmd9_3Q/exec';

  async function callAdmin(payload) {
    const pin = (field('admin-pin')?.value || '').trim();
    if (!pin) {
      cloudMsg('Escribe tu PIN de moderador (configurado en Google Sheets → menú AlexDom104).');
      return null;
    }
    cloudMsg('Conectando con Google Apps Script…');
    try {
      const res = await fetch(apiUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ ...payload, pin })
      });
      const data = await res.json();
      if (!data.ok) {
        cloudMsg(data.error || 'Operación rechazada por el servidor.');
        return null;
      }
      return data;
    } catch {
      cloudMsg('No se pudo conectar con Google Apps Script.');
      return null;
    }
  }

  if (field('sync-stream-btn')) {
    field('sync-stream-btn').onclick = async () => {
      const s = session();
      if (!s || !s.closed) return cloudMsg('Cierra primero el directo actual antes de subirlo a Google Sheets.');
      const registros = Object.entries(s.counts).map(([nick, tickets]) => ({
        nick,
        tickets,
        plataforma: (s.platforms && s.platforms[nick]) || 'Twitch'
      }));
      if (!registros.length) return cloudMsg('No hay tickets en este directo.');
      const data = await callAdmin({ action: 'admin_import_stream', directoId: s.id, registros });
      if (data) cloudMsg('Directo ' + data.directoId + ' sincronizado en TicketsDirectos (' + data.importados + ' participantes).');
    };
  }

  if (field('load-pool-btn')) {
    field('load-pool-btn').onclick = async () => {
      const data = await callAdmin({ action: 'admin_pool' });
      if (!data) return;
      const list = data.participantes || [];
      cloudMsg('Pool consolidado cargado desde Sheets: ' + list.length + ' participantes (' + list.reduce((a, b) => a + b.puntosTotales, 0) + ' pts totales).');
      if (list.length) {
        const s = session();
        if (s && !s.closed && confirm('¿Cargar el top de participantes de Sheets al visor OBS (sin alterar tus registros locales)?')) {
          publishObs({ state: 'idle' });
        }
      }
    };
  }

  if (field('save-winner-btn')) {
    field('save-winner-btn').onclick = async () => {
      const s = session();
      const latest = s && s.winners && s.winners[0];
      if (!latest) return cloudMsg('Primero sortea un ganador en la ruleta.');
      const data = await callAdmin({
        action: 'admin_record_winner',
        nick: latest.nick,
        plataforma: latest.platform || 'Twitch',
        puntos: latest.points || 0,
        estado: 'Anunciado en directo'
      });
      if (data) cloudMsg('Ganador @' + data.nick + ' guardado oficialmente en la pestaña Ganadores.');
    };
  }

  try {
    saved = localStorage.getItem(KEY);
    if (saved) sessions = JSON.parse(saved);
    if (sessions.length) { render(); publishObs(); }
    else create();
  } catch {
    statusText('No se pudo abrir el historial local de este navegador.');
  }
})();
