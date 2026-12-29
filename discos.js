'use strict';
(() => {
  const el = id => document.getElementById(id);
  const songs = discografia.flatMap((album, a) =>
    album.tracks.map((t, i) => ({
      ...t,
      a,
      i,
      key: a + '-' + i,
      releaseType: album.type || 'album',
      releaseName: album.name,
      releaseLang: t.language || album.language || 'es'
    }))
  );
  const byYoutube = new Map(songs.map(s => [s.youtube, s]));
  const normalize = text =>
    String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/remix/g, 'alternate mix');

  const typeLabel = { album: 'Álbum', ep: 'EP', single: 'Sencillo' };
  const langLabel = { es: 'Español', en: 'Inglés', bilingue: 'Bilingüe' };

  const formatDate = iso => {
    if (!iso) return '';
    const d = new Date(iso + 'T12:00:00');
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  let current = songs[0];
  let albumIndex = 0;
  let visible = [];
  let playerMode = 'vinyl'; // 'vinyl' | 'youtube' | 'spotify' | 'spotify-album'
  let filterType = 'all';
  let filterLang = 'all';

  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  const shelf = el('shelf');

  function create(tag, text, cls) {
    const node = document.createElement(tag);
    if (text !== undefined && text !== null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }

  function extLink(label, url, cls) {
    const a = create('a', label, cls);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }

  // Resumen real del catálogo en cabecera
  const albumsCount = discografia.filter(a => a.type === 'album').length;
  const epCount = discografia.filter(a => a.type === 'ep').length;
  const singlesCount = discografia.find(a => a.type === 'single')?.tracks.length || 0;
  const enTracks = songs.filter(s => s.releaseLang === 'en').length;
  const esTracks = songs.filter(s => s.releaseLang === 'es').length;
  if (el('catalog-stats')) {
    el('catalog-stats').textContent =
      `${albumsCount} álbumes · ${epCount} EP · ${singlesCount} sencillos · ${songs.length} canciones (${esTracks} en español, ${enTracks} en inglés)`;
  }

  // ── Construir cinta 3D de lanzamientos ──
  function buildShelf() {
    el('jump').replaceChildren();
    shelf.replaceChildren();
    const jumpFrag = document.createDocumentFragment();
    const shelfFrag = document.createDocumentFragment();
    discografia.forEach((album, i) => {
      const year = album.releaseDate ? ' (' + album.releaseDate.slice(0, 4) + ')' : '';
      jumpFrag.append(new Option(album.name + year, i));

      const b = create('button');
      b.type = 'button';
      b.dataset.albumIndex = i;
      const art = create('span', null, 'sleeve');
      const img = create('img');
      img.alt = '';
      img.loading = i < 5 ? 'eager' : 'lazy';
      img.decoding = 'async';
      img.onerror = () => {
        if (album.fallback && img.src !== album.fallback) img.src = album.fallback;
        else img.remove();
      };
      img.src = album.cover || album.fallback || 'Images/Logo.png';
      art.append(create('b', String(i + 1).padStart(2, '0')), img);

      const tags = create('div', null, 'shelf-tags');
      tags.append(create('span', typeLabel[album.type] || 'Lanzamiento'));
      if (album.releaseDate) tags.append(create('span', album.releaseDate.slice(0, 4)));
      if (album.language) tags.append(create('span', langLabel[album.language] || album.language));

      b.append(
        art,
        create('strong', album.name),
        create('small', album.tracks.length + ' pistas'),
        tags
      );
      b.onclick = () => choose(i);
      shelfFrag.append(b);
    });
    el('jump').append(jumpFrag);
    shelf.append(shelfFrag);
  }

  function slide(dir) {
    const first = shelf.children[0];
    if (!first) return;
    shelf.scrollBy({
      left: dir * (first.offsetWidth + 14) * Math.max(1, Math.floor(shelf.clientWidth / (first.offsetWidth + 14))),
      behavior: smooth
    });
  }

  function limits() {
    el('left').disabled = shelf.scrollLeft < 2;
    el('right').disabled = shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 2;
  }

  el('left').onclick = () => slide(-1);
  el('right').onclick = () => slide(1);
  shelf.addEventListener('scroll', limits);
  new ResizeObserver(limits).observe(shelf);

  function showPlayer() {
    el('player').scrollIntoView({ behavior: smooth, block: 'start' });
  }

  function choose(i) {
    const match = songs.find(s => s.a === i && (filterLang === 'all' || filterLang === 'bilingue' || s.releaseLang === filterLang)) || songs.find(s => s.a === i);
    if (!match) return;
    filterType = 'all';
    syncFilterButtons();
    select(match, playerMode === 'spotify-album' ? 'spotify-album' : 'vinyl', false);
    el('tracks').scrollTop = 0;
    showPlayer();
  }

  el('jump').onchange = () => choose(Number(el('jump').value));
  el('pick').onclick = () => {
    el('albums').scrollIntoView({ behavior: smooth, block: 'start' });
    el('jump').focus({ preventScroll: true });
  };

  function syncFilterButtons() {
    document.querySelectorAll('[data-type]').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === filterType ? 'true' : 'false'));
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === filterLang ? 'true' : 'false'));
  }

  document.querySelectorAll('[data-type]').forEach(btn => {
    btn.onclick = () => {
      filterType = btn.dataset.type;
      syncFilterButtons();
      if (filterType !== 'all') {
        const firstAlbum = discografia.findIndex(a => a.type === filterType);
        if (firstAlbum >= 0 && discografia[albumIndex].type !== filterType) {
          albumIndex = firstAlbum;
          const firstTrack = songs.find(s => s.a === albumIndex);
          if (firstTrack) select(firstTrack, 'vinyl', true);
          return;
        }
      }
      render();
      el('tracks').scrollTop = 0;
    };
  });

  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.onclick = () => {
      filterLang = btn.dataset.lang;
      syncFilterButtons();
      render();
      el('tracks').scrollTop = 0;
    };
  });

  let syncingFromDock = false;

  function dockPlayingCurrent() {
    const st = window.AlexDomMusicDock?.getState?.();
    return !!(st && st.playing && st.youtube && st.youtube === current?.youtube);
  }

  function syncListenButton() {
    if (playerMode === 'vinyl') {
      const playingHere = dockPlayingCurrent();
      el('listen').textContent = playingHere ? '⏸ Pausar reproducción' : '▶ Reproducir ahora';
      const mon = el('monitor');
      if (mon) mon.classList.toggle('dock-playing', playingHere);
    }
  }

  function syncFromDockState(st) {
    if (!st) return;
    if (st.youtube && byYoutube.has(st.youtube) && (!current || current.youtube !== st.youtube)) {
      const target = byYoutube.get(st.youtube);
      syncingFromDock = true;
      select(target, playerMode === 'spotify' || playerMode === 'spotify-album' ? playerMode : 'vinyl', false, false);
      syncingFromDock = false;
      const picked = el('tracks').querySelector('.picked');
      if (picked) el('tracks').scrollTop = picked.offsetTop - el('tracks').clientHeight / 2 + picked.clientHeight / 2;
    }
    syncListenButton();
  }

  window.addEventListener('alexdom-music-state', e => syncFromDockState(e.detail));

  function renderMonitor() {
    const monitor = el('monitor');
    const album = discografia[current.a];
    monitor.replaceChildren();
    monitor.classList.remove('spotify-mode', 'spotify-album-mode', 'dock-playing');

    el('mode-vinyl').setAttribute('aria-pressed', playerMode === 'vinyl' ? 'true' : 'false');
    el('mode-yt').setAttribute('aria-pressed', playerMode === 'youtube' ? 'true' : 'false');
    el('mode-sp').setAttribute('aria-pressed', playerMode === 'spotify' ? 'true' : 'false');
    el('mode-sp').disabled = !current.spotify;
    el('mode-sp-album').hidden = !album.spotify;
    el('mode-sp-album').setAttribute('aria-pressed', playerMode === 'spotify-album' ? 'true' : 'false');

    if (playerMode === 'youtube' && current.youtube) {
      window.AlexDomMusicDock?.pause?.();
      const frame = create('iframe');
      frame.title = 'YouTube · ' + current.title;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + current.youtube + '?autoplay=1&rel=0';
      monitor.append(frame);
      el('listen').textContent = '■ Volver a portada';
      if (location.protocol === 'file:') {
        el('message').textContent = 'Si YouTube restringe vistas en file://, abre el enlace oficial de YouTube o prueba Spotify.';
      }
    } else if (playerMode === 'spotify' && current.spotify) {
      window.AlexDomMusicDock?.pause?.();
      monitor.classList.add('spotify-mode');
      const frame = create('iframe');
      frame.title = 'Spotify · ' + current.title;
      frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      frame.loading = 'lazy';
      frame.src = 'https://open.spotify.com/embed/track/' + current.spotify + '?utm_source=generator&theme=0';
      monitor.append(frame);
      el('listen').textContent = '▶ Reproducir ahora';
    } else if (playerMode === 'spotify-album' && album.spotify) {
      window.AlexDomMusicDock?.pause?.();
      monitor.classList.add('spotify-album-mode');
      const frame = create('iframe');
      frame.title = 'Spotify · Álbum ' + album.name;
      frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      frame.loading = 'lazy';
      frame.src = 'https://open.spotify.com/embed/album/' + album.spotify + '?utm_source=generator&theme=0';
      monitor.append(frame);
      el('listen').textContent = '▶ Reproducir pista ahora';
    } else {
      playerMode = 'vinyl';
      const cover = create('img', null, 'artwork');
      cover.alt = 'Portada de ' + (current.cover ? current.title : album.name);
      const sources = [...new Set([current.cover, album.cover, album.fallback, 'Images/Logo.png'].filter(Boolean))];
      cover.onerror = () => { if (sources.length) cover.src = sources.shift(); else cover.remove(); };
      cover.src = sources.shift();
      const disc = create('div', null, 'record');
      const launch = create('button', null, 'launch');
      launch.type = 'button';
      launch.setAttribute('aria-label', 'Reproducir o pausar ' + current.title);
      launch.append(disc, cover);
      launch.onclick = () => playCurrentInDock();
      monitor.append(launch);
      syncListenButton();
    }
  }

  function playCurrentInDock() {
    if (window.AlexDomMusicDock && current.youtube) {
      if (dockPlayingCurrent()) {
        window.AlexDomMusicDock.pause();
      } else {
        playerMode = 'vinyl';
        renderMonitor();
        window.AlexDomMusicDock.playByYoutube(current.youtube);
      }
      return;
    }
    playerMode = playerMode === 'youtube' ? 'vinyl' : 'youtube';
    renderMonitor();
  }

  el('mode-vinyl').onclick = () => { playerMode = 'vinyl'; renderMonitor(); };
  el('mode-yt').onclick = () => { if (current.youtube) { playerMode = 'youtube'; renderMonitor(); } };
  el('mode-sp').onclick = () => { if (current.spotify) { playerMode = 'spotify'; renderMonitor(); } };
  el('mode-sp-album').onclick = () => { if (discografia[current.a].spotify) { playerMode = 'spotify-album'; renderMonitor(); } };
  el('listen').onclick = () => {
    if (playerMode === 'youtube') {
      playerMode = 'vinyl';
      renderMonitor();
      return;
    }
    playCurrentInDock();
  };

  function render() {
    const q = normalize(el('query').value);
    const album = discografia[albumIndex];
    const isGlobalFilter = !!q || filterType !== 'all' || filterLang !== 'all';

    visible = songs.filter(s => {
      const aObj = discografia[s.a];
      if (filterType !== 'all' && aObj.type !== filterType) return false;
      if (filterLang === 'es' && s.releaseLang !== 'es') return false;
      if (filterLang === 'en' && s.releaseLang !== 'en') return false;
      if (filterLang === 'bilingue' && aObj.language !== 'bilingue') return false;
      if (q) {
        const hay = normalize(s.title + ' ' + aObj.name + ' ' + (s.releaseLang === 'en' ? 'ingles english' : 'espanol spanish') + ' ' + (typeLabel[aObj.type] || ''));
        return hay.includes(q);
      }
      return isGlobalFilter ? true : s.a === albumIndex;
    });

    if (q) {
      el('heading').textContent = 'Resultados de búsqueda';
      el('album-desc').textContent = 'Coincidencias en toda la discografía oficial de AlexDom104.';
    } else if (filterType !== 'all' || filterLang !== 'all') {
      const parts = [];
      if (filterType !== 'all') parts.push(typeLabel[filterType] + 's');
      if (filterLang !== 'all') parts.push(langLabel[filterLang]);
      el('heading').textContent = 'Filtro: ' + parts.join(' · ');
      el('album-desc').textContent = 'Mostrando canciones verificadas que cumplen los criterios seleccionados.';
    } else {
      el('heading').textContent = album.name;
      const dateStr = album.releaseDate ? formatDate(album.releaseDate) + ' · ' : '';
      el('album-desc').textContent = dateStr + (album.description || '');
    }

    el('total').textContent = visible.length + ' de ' + songs.length + ' pistas';

    const relBox = el('release');
    relBox.replaceChildren();
    if (!isGlobalFilter) {
      if (album.spotify) relBox.append(extLink('Spotify ↗', 'https://open.spotify.com/album/' + album.spotify));
      if (album.playlist) relBox.append(extLink('YT Music ↗', 'https://music.youtube.com/playlist?list=' + album.playlist));
      if (album.appleMusic) relBox.append(extLink('Apple Music ↗', album.appleMusic));
      if (album.deezer) relBox.append(extLink('Deezer ↗', album.deezer));
    }

    [...shelf.children].forEach((b, i) => {
      const aObj = discografia[i];
      const matchType = filterType === 'all' || aObj.type === filterType;
      const matchLang = filterLang === 'all' || aObj.language === filterLang || (filterLang === 'es' && aObj.language === 'bilingue') || (filterLang === 'en' && aObj.language === 'bilingue');
      b.hidden = !(matchType && matchLang);
      b.setAttribute('aria-pressed', i === albumIndex ? 'true' : 'false');
    });

    const list = el('tracks');
    list.replaceChildren();
    const listFrag = document.createDocumentFragment();
    for (const t of visible) {
      const row = create('div', null, 'track' + (current === t ? ' picked' : ''));
      row.dataset.key = t.key;
      const b = create('button', null, 'track-btn');
      b.type = 'button';
      b.setAttribute('aria-label', 'Seleccionar ' + t.title);

      const num = create('span', String(t.i + 1).padStart(2, '0'), 'track-num');
      const wrap = create('span', null, 'track-title-wrap');
      wrap.append(create('span', t.title, 'track-title'));

      const meta = create('span', null, 'track-meta');
      if (isGlobalFilter) meta.append(create('span', discografia[t.a].name));
      if (t.releaseDate) meta.append(create('span', formatDate(t.releaseDate)));
      meta.append(create('span', t.releaseLang === 'en' ? 'EN' : 'ES', 'mini-lang ' + (t.releaseLang === 'en' ? 'en' : 'es')));
      if (t.pairLabel) meta.append(create('span', '⇄ ' + t.pairLabel, 'mini-pair'));
      wrap.append(meta);

      b.append(num, wrap);
      b.onclick = () => {
        select(t, playerMode === 'spotify' && t.spotify ? 'spotify' : (playerMode === 'youtube' ? 'youtube' : 'vinyl'), true);
        if (matchMedia('(max-width:960px)').matches) showPlayer();
      };
      row.append(b);

      if (t.spotify) {
        const spBtn = create('button', '♫', 'sp-mini');
        spBtn.type = 'button';
        spBtn.title = 'Vista previa oficial en Spotify';
        spBtn.setAttribute('aria-label', 'Abrir ' + t.title + ' en reproductor Spotify');
        spBtn.onclick = () => { select(t, 'spotify', true); if (matchMedia('(max-width:960px)').matches) showPlayer(); };
        row.append(spBtn);
      }

      if (t.youtube) {
        const quick = create('button', '▶', 'play-row');
        quick.type = 'button';
        quick.title = 'Reproducir pista';
        quick.setAttribute('aria-label', 'Reproducir ' + t.title);
        quick.onclick = () => {
          select(t, 'vinyl', true);
          if (window.AlexDomMusicDock) {
            window.AlexDomMusicDock.playByYoutube(t.youtube);
          } else {
            select(t, 'youtube', true);
          }
          if (matchMedia('(max-width:960px)').matches) showPlayer();
        };
        row.append(quick);
      }

      listFrag.append(row);
    }

    if (!visible.length) {
      listFrag.append(create('p', 'Sin coincidencias. Prueba con otro título o limpia los filtros de tipo e idioma.'));
    }
    list.append(listFrag);
    lastRenderedFilterSig = `${albumIndex}|${filterType}|${filterLang}|${q}`;
    const off = visible.length <= 1;
    el('prev').disabled = el('next').disabled = off;
  }

  let lastRenderedFilterSig = '';
  let searchTimer = 0;

  function select(t, nextMode = 'vinyl', keepQuery = false, changeURL = true) {
    if (!t) return;
    current = t;
    albumIndex = t.a;
    if (nextMode === 'spotify' && !t.spotify) nextMode = 'vinyl';
    playerMode = nextMode;

    if (!keepQuery) el('query').value = '';
    el('jump').value = albumIndex;
    const card = shelf.children[albumIndex];
    if (card && !card.hidden) {
      shelf.scrollTo({ left: card.offsetLeft - (shelf.clientWidth - card.offsetWidth) / 2, behavior: changeURL ? smooth : 'instant' });
    }
    if (changeURL) history.replaceState(null, '', '#pista-' + t.key);

    const album = discografia[t.a];
    el('release-badge').textContent = (typeLabel[album.type] || 'Lanzamiento') + ' · ' + album.name;
    el('position').textContent = (t.i + 1) + ' / ' + album.tracks.length;
    el('selected').textContent = t.title;
    el('message').textContent = '';

    // Badges de metadatos verificados
    const badges = el('track-badges');
    badges.replaceChildren();
    badges.append(create('span', typeLabel[album.type] || 'Lanzamiento', 'tag-pill type'));
    badges.append(create('span', t.releaseLang === 'en' ? 'Versión en inglés (EN)' : 'Versión en español (ES)', 'tag-pill ' + (t.releaseLang === 'en' ? 'lang-en' : 'lang-es')));
    const dateVal = t.releaseDate || album.releaseDate;
    if (dateVal) badges.append(create('span', 'Lanzamiento: ' + formatDate(dateVal), 'tag-pill'));

    // Botón de salto directo a contraparte ES <-> EN si existe
    const pairSlot = el('pair-slot');
    pairSlot.replaceChildren();
    if (t.pairYoutube && byYoutube.has(t.pairYoutube)) {
      const twin = byYoutube.get(t.pairYoutube);
      const jumpBtn = create('button', '⇄ Escuchar versión alternativa: ' + (t.pairLabel || twin.title), 'pair-jump');
      jumpBtn.type = 'button';
      jumpBtn.onclick = () => select(twin, playerMode === 'spotify' && twin.spotify ? 'spotify' : (playerMode === 'youtube' ? 'youtube' : 'vinyl'), false);
      pairSlot.append(jumpBtn);
    }

    // Enlaces directos oficiales por plataforma
    const details = el('details');
    details.replaceChildren();
    details.append(create('small', 'Escuchar en plataformas oficiales:'));
    if (t.spotify) details.append(extLink('Spotify ↗', 'https://open.spotify.com/track/' + t.spotify, 'sp-link'));
    if (t.youtube) details.append(extLink('YouTube ↗', 'https://www.youtube.com/watch?v=' + t.youtube));
    const playlist = t.playlist || album.playlist;
    if (playlist) details.append(extLink('YT Music ↗', 'https://music.youtube.com/watch?v=' + (t.releaseVideo || t.youtube) + '&list=' + playlist));
    if (t.appleMusic || album.appleMusic) details.append(extLink('Apple Music ↗', t.appleMusic || album.appleMusic));
    if (t.deezer || album.deezer) details.append(extLink('Deezer ↗', t.deezer || album.deezer));
    if (t.alternate) details.append(extLink('Otro video ↗', 'https://www.youtube.com/watch?v=' + t.alternate));

    renderMonitor();

    if (!syncingFromDock && playerMode === 'vinyl' && t.youtube && window.AlexDomMusicDock?.cueByYoutube) {
      const dockSt = window.AlexDomMusicDock.getState?.();
      if (!dockSt || dockSt.youtube !== t.youtube) {
        window.AlexDomMusicDock.cueByYoutube(t.youtube);
      }
    }

    const qNow = normalize(el('query').value);
    const sigNow = `${albumIndex}|${filterType}|${filterLang}|${qNow}`;
    if (sigNow === lastRenderedFilterSig && el('tracks').children.length) {
      const prevRow = el('tracks').querySelector('.track.picked');
      if (prevRow) prevRow.classList.remove('picked');
      const nextRow = el('tracks').querySelector(`.track[data-key="${t.key}"]`);
      if (nextRow) nextRow.classList.add('picked');
      [...shelf.children].forEach((b, i) => b.setAttribute('aria-pressed', i === albumIndex ? 'true' : 'false'));
    } else {
      const oldScroll = el('tracks').scrollTop;
      render();
      el('tracks').scrollTop = oldScroll;
    }
  }

  function step(dir) {
    if (!visible.length) return;
    const i = visible.indexOf(current);
    const nextTrack = visible[(i < 0 ? (dir > 0 ? 0 : visible.length - 1) : (i + dir + visible.length) % visible.length)];
    select(nextTrack, playerMode, true);
    const picked = el('tracks').querySelector('.picked');
    if (picked) el('tracks').scrollTop = picked.offsetTop - el('tracks').clientHeight / 2 + picked.clientHeight / 2;
  }

  el('prev').onclick = () => step(-1);
  el('next').onclick = () => step(1);
  el('query').oninput = () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { render(); el('tracks').scrollTop = 0; }, 110);
  };

  el('share').onclick = async () => {
    const url = location.protocol === 'file:'
      ? 'https://www.youtube.com/watch?v=' + current.youtube
      : location.href.split('#')[0] + '#pista-' + current.key;
    try {
      await navigator.clipboard.writeText(url);
      el('message').textContent = 'Enlace directo copiado al portapapeles.';
    } catch {
      el('message').textContent = url;
    }
  };

  function loadSelection() {
    const hashTarget = songs.find(t => '#pista-' + t.key === location.hash);
    const dockYt = window.AlexDomMusicDock?.getState?.()?.youtube;
    const dockTarget = !hashTarget && dockYt && byYoutube.has(dockYt) ? byYoutube.get(dockYt) : null;
    // En la carga inicial no sobrescribe el dock si ya estaba sonando otra pista en el portal.
    syncingFromDock = !hashTarget;
    select(hashTarget || dockTarget || songs[0], 'vinyl', false, false);
    syncingFromDock = false;
  }

  buildShelf();
  window.addEventListener('hashchange', loadSelection);
  loadSelection();
})();
