'use strict';
(() => {
  if (typeof ALEXDOM_STREAMS === 'undefined') return;
  const $ = id => document.getElementById(id);
  const data = ALEXDOM_STREAMS;
  const host = location.hostname || 'alexdom104.github.io';

  let activeSlide = 0;
  let currentVideo = data.featuredVideos[0];
  let twitchLoaded = false;
  let kickLoaded = false;
  let spotifyLoaded = false;

  // ── 1. Estado real de transmisión en vivo (Twitch DecAPI, sin datos inventados) ──
  async function initLiveStatus() {
    const card = $('live-card');
    const pill = $('live-pill-text');
    const meta = $('live-meta');
    const streamBadge = $('stage-twitch-sub');

    const status = await fetchAlexDomLiveStatus();
    if (status.live) {
      card.classList.add('is-live');
      pill.textContent = 'En vivo ahora · ' + status.uptime;
      const details = [status.game, status.title].filter(Boolean);
      meta.innerHTML = '<strong>' + escapeHtml(details[0] || 'Transmisión en Twitch') + '</strong>' +
        escapeHtml(details[1] || 'Directo activo en twitch.tv/alexdom104');
      if (streamBadge) streamBadge.textContent = 'En vivo · ' + (status.game || status.uptime);
    } else if (status.ok) {
      card.classList.remove('is-live');
      pill.textContent = 'Fuera de línea';
      const lastGame = status.game ? '<strong>Última categoría: ' + escapeHtml(status.game) + '</strong>' : '<strong>Twitch · alexdom104</strong>';
      const lastTitle = status.title ? 'Último título: ' + escapeHtml(status.title) : 'Sin transmisión activa en este momento.';
      meta.innerHTML = lastGame + lastTitle;
      if (streamBadge) streamBadge.textContent = status.game ? 'Último directo: ' + status.game : 'Twitch · Kick';
    } else {
      pill.textContent = 'Estado no disponible';
      meta.innerHTML = '<strong>Twitch · alexdom104</strong>Abre Twitch o Kick para comprobar si hay transmisión activa.';
    }
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  // ── 2. Escenario 3D curvo (4 tarjetas interactivas) ──
  const slides = [...document.querySelectorAll('.sh-slide')];
  const tabs = [...document.querySelectorAll('[data-stage-tab]')];

  function renderStagePositions() {
    const total = slides.length;
    slides.forEach((slide, i) => {
      const diff = (i - activeSlide + total) % total;
      let pos = 'back';
      if (diff === 0) pos = 'center';
      else if (diff === 1) pos = 'right';
      else if (diff === total - 1) pos = 'left';
      slide.dataset.pos = pos;
      slide.setAttribute('aria-hidden', pos === 'back' ? 'true' : 'false');
    });
    tabs.forEach((btn, i) => btn.setAttribute('aria-pressed', i === activeSlide ? 'true' : 'false'));
  }

  function setSlide(index) {
    const prevSlide = activeSlide;
    activeSlide = (index + slides.length) % slides.length;
    if (prevSlide === 0 && activeSlide !== 0 && $('yt-stage-frame')?.querySelector('iframe')) {
      renderVideoStage(false);
    }
    renderStagePositions();
  }

  tabs.forEach((btn, i) => btn.addEventListener('click', () => setSlide(i)));
  slides.forEach((slide, i) => {
    slide.addEventListener('click', e => {
      if (i !== activeSlide) {
        e.preventDefault();
        setSlide(i);
      }
    });
  });

  $('stage-prev')?.addEventListener('click', () => setSlide(activeSlide - 1));
  $('stage-next')?.addEventListener('click', () => setSlide(activeSlide + 1));

  // Teclado y gesto táctil en el escenario 3D
  const ribbon = $('stage-ribbon');
  let touchStartX = null;
  ribbon?.addEventListener('touchstart', e => {
    touchStartX = e.touches.length === 1 ? e.touches[0].clientX : null;
  }, { passive: true });
  ribbon?.addEventListener('touchend', e => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 48) setSlide(activeSlide + (dx < 0 ? 1 : -1));
  }, { passive: true });

  window.addEventListener('keydown', e => {
    if (e.target.matches('input,textarea,select,button,a')) return;
    if (e.key === 'ArrowRight') setSlide(activeSlide + 1);
    if (e.key === 'ArrowLeft') setSlide(activeSlide - 1);
  });

  // ── 3. Contenido de cada tarjeta del escenario ──
  function renderVideoStage(autoPlay) {
    const frame = $('yt-stage-frame');
    if (!frame || !currentVideo) return;
    if (autoPlay) {
      window.AlexDomMusicDock?.pause?.();
      const iframe = document.createElement('iframe');
      iframe.title = 'YouTube · ' + currentVideo.title;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + currentVideo.id + '?autoplay=1&rel=0';
      frame.replaceChildren(iframe);
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sh-video-poster';
      btn.setAttribute('aria-label', 'Reproducir ' + currentVideo.title);
      btn.innerHTML =
        '<img src="https://i.ytimg.com/vi/' + currentVideo.id + '/hqdefault.jpg" alt="" loading="lazy">' +
        '<span class="sh-play-badge" aria-hidden="true">▶</span>' +
        '<span class="sh-poster-caption"><strong>' + escapeHtml(currentVideo.title) + '</strong>' +
        '<small>' + escapeHtml(currentVideo.tag + ' · ' + currentVideo.date + ' · @alexdom104') + '</small></span>';
      btn.onclick = () => renderVideoStage(true);
      frame.replaceChildren(btn);
    }
    const strip = $('yt-video-strip');
    if (strip) {
      [...strip.children].forEach((chip, idx) => {
        chip.setAttribute('aria-pressed', data.featuredVideos[idx].id === currentVideo.id ? 'true' : 'false');
      });
    }
  }

  function initVideoStrip() {
    const strip = $('yt-video-strip');
    if (!strip) return;
    strip.replaceChildren();
    data.featuredVideos.forEach(vid => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sh-vid-chip';
      btn.innerHTML = '<img src="https://i.ytimg.com/vi/' + vid.id + '/mqdefault.jpg" alt="" loading="lazy"><span>' + escapeHtml(vid.title) + '</span>';
      btn.onclick = e => {
        e.stopPropagation();
        currentVideo = vid;
        renderVideoStage(false);
      };
      strip.append(btn);
    });
    renderVideoStage(false);
  }

  $('load-twitch-embed')?.addEventListener('click', e => {
    e.stopPropagation();
    const box = $('stream-stage-frame');
    if (!box) return;
    if (location.protocol === 'file:') {
      box.innerHTML = '<div style="padding:22px;text-align:center"><p style="color:#ccdded;margin:0 0 12px">Twitch requiere ejecutarse desde un dominio HTTP/HTTPS para incrustar el reproductor.</p><a class="sh-btn primary" href="https://twitch.tv/alexdom104" target="_blank" rel="noopener">Abrir Twitch ↗</a></div>';
      return;
    }
    window.AlexDomMusicDock?.pause?.();
    twitchLoaded = true;
    kickLoaded = false;
    const iframe = document.createElement('iframe');
    iframe.title = 'Reproductor oficial de Twitch · AlexDom104';
    iframe.allow = 'autoplay; fullscreen';
    iframe.src = 'https://player.twitch.tv/?channel=' + data.liveConfig.twitchUser + '&parent=' + encodeURIComponent(host) + '&muted=true';
    box.replaceChildren(iframe);
  });

  $('load-kick-embed')?.addEventListener('click', e => {
    e.stopPropagation();
    const box = $('stream-stage-frame');
    if (!box) return;
    window.AlexDomMusicDock?.pause?.();
    kickLoaded = true;
    twitchLoaded = false;
    const iframe = document.createElement('iframe');
    iframe.title = 'Reproductor oficial de Kick · AlexDom104';
    iframe.allow = 'autoplay; fullscreen';
    iframe.src = 'https://player.kick.com/' + data.liveConfig.kickUser;
    box.replaceChildren(iframe);
  });

  $('load-spotify-stage')?.addEventListener('click', e => {
    e.stopPropagation();
    const box = $('music-stage-frame');
    if (!box || spotifyLoaded) return;
    window.AlexDomMusicDock?.pause?.();
    spotifyLoaded = true;
    const iframe = document.createElement('iframe');
    iframe.title = 'Spotify · Álbum Podría de AlexDom104';
    iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    iframe.src = 'https://open.spotify.com/embed/album/5rDGkBkrJECaZVvi6oTBVb?utm_source=generator&theme=0';
    box.replaceChildren(iframe);
  });

  // ── 4. Constelación de plataformas en orbes 3D (abrir directo + satélite copiar) ──
  function renderPlatforms() {
    const grid = $('platforms-grid');
    if (!grid) return;
    const list = [...data.platforms.streams, ...data.platforms.social];
    grid.replaceChildren();
    for (const item of list) {
      const slot = document.createElement('div');
      slot.className = 'c-orb-slot';

      const orb = document.createElement('a');
      orb.className = 'c-orb';
      orb.style.setProperty('--orb-accent', item.accent || '#ef5085');
      orb.href = item.url;
      orb.target = '_blank';
      orb.rel = 'noopener';
      orb.title = 'Abrir ' + item.name + ' (' + item.handle + ')';
      orb.innerHTML = '<img class="orb-icon-img" src="' + item.icon + '" alt="" loading="lazy">';

      const copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'c-orb-copy';
      copy.dataset.copy = item.url;
      copy.title = 'Copiar enlace de ' + item.name;
      copy.setAttribute('aria-label', 'Copiar enlace de ' + item.name);
      copy.textContent = '⧉';

      const cap = document.createElement('div');
      cap.className = 'c-orb-caption';
      cap.innerHTML = '<strong>' + escapeHtml(item.name) + '</strong><small>' + escapeHtml(item.desc) + '</small>';

      slot.append(orb, copy, cap);
      grid.append(slot);
    }
  }

  // ── 5. Tablero comunitario y estado real del sorteo (solo lectura a Apps Script) ──
  function renderBoard() {
    const board = $('community-board');
    if (!board) return;
    board.replaceChildren();
    for (const entry of data.communityBoard) {
      const box = document.createElement('div');
      box.className = 'sh-board-item';
      const cta = entry.internal
        ? '<a class="sh-btn cyan" href="' + entry.internal + '">' + escapeHtml(entry.actionLabel) + ' →</a>'
        : '<a class="sh-btn cyan" href="' + entry.url + '" target="_blank" rel="noopener">' + escapeHtml(entry.actionLabel) + ' ↗</a>';
      box.innerHTML = '<small>' + escapeHtml(entry.badge) + '</small><strong>' + escapeHtml(entry.title) + '</strong><p>' + escapeHtml(entry.detail) + '</p>' + cta;
      board.append(box);
    }
  }

  async function initRaffleWidget() {
    const statusEl = $('raffle-status-text');
    const timerBox = $('raffle-timer');
    if (!statusEl) return;
    try {
      const res = await fetch(data.liveConfig.raffleScriptUrl, { signal: AbortSignal.timeout(9000) });
      if (!res.ok) throw new Error();
      const cfg = await res.json();
      if (!cfg.inicio || !cfg.fin) {
        statusEl.textContent = 'No hay sorteo activo en este momento. Los próximos sorteos se anuncian en Twitch y Discord.';
        return;
      }
      const now = Date.now();
      const start = new Date(cfg.inicio).getTime();
      const end = new Date(cfg.fin).getTime();
      if (now < start) {
        statusEl.textContent = 'Próximo sorteo programado para iniciar el ' + new Date(start).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }) + '.';
      } else if (now > end) {
        statusEl.textContent = 'El último sorteo registrado finalizó el ' + new Date(end).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }) + '. ¡Mantente atento en Twitch para el siguiente!';
      } else {
        statusEl.textContent = '¡Hay un sorteo activo ahora! Acumula puntos y canjea hasta 5 !ticket por directo.';
        timerBox.hidden = false;
        const tick = () => {
          const diff = end - Date.now();
          if (diff <= 0) {
            timerBox.hidden = true;
            statusEl.textContent = 'El sorteo acaba de concluir. Revisa el anuncio de ganadores en Twitch.';
            return;
          }
          $('rt-d').textContent = String(Math.floor(diff / 864e5)).padStart(2, '0');
          $('rt-h').textContent = String(Math.floor((diff % 864e5) / 36e5)).padStart(2, '0');
          $('rt-m').textContent = String(Math.floor((diff % 36e5) / 6e4)).padStart(2, '0');
          $('rt-s').textContent = String(Math.floor((diff % 6e4) / 1000)).padStart(2, '0');
        };
        tick();
        setInterval(tick, 1000);
      }
    } catch {
      statusEl.textContent = 'Consulta el estado y las fechas de sorteos directamente en el apartado de Sorteos.';
    }
  }

  renderStagePositions();
  initVideoStrip();
  renderPlatforms();
  renderBoard();
  initLiveStatus();
  initRaffleWidget();
})();
