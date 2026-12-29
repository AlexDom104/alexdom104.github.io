'use strict';
// Reproductor musical flotante inferior derecho — AlexDom104
// Utiliza exclusivamente la API oficial de YouTube IFrame Player sobre el catálogo verificado (catalogo.js).
(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const rootStyle = document.documentElement.style;

  // Motor ligero de pulso rítmico sincronizado con la reproducción activa (compartido entre portal e iframes).
  const BeatEngine = (() => {
    let active = false;
    let bpm = 114;
    let baseTime = 0;
    let syncStamp = 0;
    let kick = 0;
    let energy = 0;
    let raf = 0;
    let getRealTime = null;

    function bpmFromId(id) {
      let h = 0;
      const s = String(id || 'alexdom');
      for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
      return 104 + (h % 21); // 104–124 BPM característico por pista
    }

    function publish() {
      window.AlexDomBeat = { playing: active, kick, energy, bpm };
      rootStyle.setProperty('--beat-kick', kick.toFixed(3));
      rootStyle.setProperty('--beat-energy', energy.toFixed(3));
    }

    function step() {
      raf = 0;
      if (reducedMotion.matches || document.hidden) {
        kick = 0; energy = 0;
        publish();
        return;
      }
      if (active) {
        const now = performance.now();
        let t = baseTime + (now - syncStamp) / 1000;
        if (typeof getRealTime === 'function') {
          const rt = getRealTime();
          if (Number.isFinite(rt) && rt > 0) {
            baseTime = rt;
            syncStamp = now;
            t = rt;
          }
        }
        const phase = t * (bpm / 60) * Math.PI;
        const targetKick = Math.pow(Math.abs(Math.sin(phase)), 6);
        const targetEnergy = 0.5 + 0.5 * Math.sin(phase * 0.5);
        kick += (targetKick - kick) * (targetKick > kick ? 0.46 : 0.15);
        energy += (targetEnergy - energy) * 0.14;
        publish();
        raf = requestAnimationFrame(step);
      } else if (kick > 0.004 || energy > 0.004) {
        kick *= 0.82;
        energy *= 0.82;
        if (kick < 0.004) kick = 0;
        if (energy < 0.004) energy = 0;
        publish();
        raf = requestAnimationFrame(step);
      } else {
        kick = 0; energy = 0;
        publish();
      }
    }

    function setState(playing, youtubeId, currentTimeSec, timeProvider) {
      active = !!playing && !reducedMotion.matches;
      if (youtubeId) bpm = bpmFromId(youtubeId);
      if (Number.isFinite(currentTimeSec)) {
        baseTime = currentTimeSec;
        syncStamp = performance.now();
      }
      if (timeProvider !== undefined) getRealTime = timeProvider;
      document.body.classList.toggle('music-playing', active);
      if (!raf) raf = requestAnimationFrame(step);
    }

    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) setState(false);
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && active && !raf) raf = requestAnimationFrame(step);
    });

    publish();
    return { setState, bpmFromId };
  })();

  const isEmbeddedInPortal = window.self !== window.top;

  // Si cualquier página corre embebida dentro de #viewer del portal principal, delega al dock persistente del padre
  // para evitar duplicados y mantener la reproducción continua sin cortes al cambiar de orbe o sección.
  if (isEmbeddedInPortal) {
    let lastState = { youtube: '', playing: false };
    window.addEventListener('message', event => {
      if (event.data?.type === 'music-state') {
        lastState = { youtube: event.data.youtube || '', playing: !!event.data.playing };
        BeatEngine.setState(lastState.playing, lastState.youtube, Number(event.data.time) || 0, null);
        window.dispatchEvent(new CustomEvent('alexdom-music-state', { detail: lastState }));
      }
    });
    window.AlexDomMusicDock = {
      playByYoutube(youtube) {
        if (!youtube) return false;
        window.parent.postMessage({ type: 'music-cmd', cmd: 'play', youtube }, '*');
        return true;
      },
      pause() {
        window.parent.postMessage({ type: 'music-cmd', cmd: 'pause' }, '*');
      },
      toggle() {
        window.parent.postMessage({ type: 'music-cmd', cmd: 'toggle' }, '*');
      },
      getState() { return lastState; }
    };
    window.parent.postMessage({ type: 'music-cmd', cmd: 'sync' }, '*');
    return;
  }

  if (typeof discografia === 'undefined' || !Array.isArray(discografia)) return;

  const tracks = discografia.flatMap((album, a) =>
    (album.tracks || [])
      .filter(t => t.youtube)
      .map((t, i) => ({
        title: t.title,
        youtube: t.youtube,
        spotify: t.spotify || '',
        album: album.name,
        cover: t.cover || album.cover || album.fallback || 'Images/Logo.png',
        fallback: album.fallback || 'Images/Logo.png',
        key: a + '-' + i
      }))
  );

  if (!tracks.length) return;

  const byYoutube = new Map(tracks.map((t, idx) => [t.youtube, idx]));
  const STORAGE_KEY = 'alexdom_dock_state';
  const savedState = (() => {
    try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch { return {}; }
  })();

  let index = byYoutube.has(savedState.youtube) ? byYoutube.get(savedState.youtube) : 0;
  let resumeSeconds = Number(savedState.time) > 0 ? Number(savedState.time) : 0;
  let shuffle = !!savedState.shuffle;
  let player = null;
  let apiLoading = false;
  let playerReady = false;
  let isPlaying = false;
  let pendingPlay = false;
  let pendingVideoId = '';
  let consecutiveErrors = 0;
  let progressTimer = 0;
  let statusNote = '';

  const fmtTime = sec => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    return m + ':' + String(s % 60).padStart(2, '0');
  };

  // ── Construir UI del rectángulo flotante inferior derecho ──
  const dock = document.createElement('aside');
  dock.id = 'ad-music-dock';
  dock.setAttribute('aria-label', 'Reproductor de música de AlexDom104');
  if (matchMedia('(max-width: 720px), (max-height: 520px)').matches) dock.classList.add('collapsed');

  dock.innerHTML =
    '<div class="ad-yt-drawer" aria-hidden="true"><div id="ad-yt-slot"></div></div>' +
    '<div class="ad-dock-shell">' +
      '<div class="ad-dock-top">' +
        '<button type="button" class="ad-dock-cover-btn" id="ad-cover-btn" title="Ir a Música / Ver portada">' +
          '<img id="ad-cover" src="" alt="">' +
          '<span class="ad-eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '</button>' +
        '<div class="ad-dock-info">' +
          '<div class="ad-dock-title" id="ad-title"></div>' +
          '<div class="ad-dock-sub" id="ad-sub"></div>' +
        '</div>' +
        '<div class="ad-dock-controls">' +
          '<button type="button" class="ad-dock-btn" id="ad-prev" title="Canción anterior" aria-label="Canción anterior">⏮</button>' +
          '<button type="button" class="ad-dock-btn play-main" id="ad-play" title="Reproducir" aria-label="Reproducir">▶</button>' +
          '<button type="button" class="ad-dock-btn" id="ad-next" title="Siguiente canción" aria-label="Siguiente canción">⏭</button>' +
          '<button type="button" class="ad-dock-btn" id="ad-collapse" title="Minimizar o expandir reproductor" aria-label="Minimizar o expandir reproductor">▾</button>' +
        '</div>' +
      '</div>' +
      '<div class="ad-dock-foot">' +
        '<div class="ad-progress-wrap" id="ad-progress" role="slider" tabindex="0" aria-label="Progreso de la canción" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
          '<div class="ad-progress-track"><div class="ad-progress-fill" id="ad-fill"></div></div>' +
        '</div>' +
        '<span class="ad-dock-time" id="ad-time">0:00 / 0:00</span>' +
        '<div class="ad-dock-extra">' +
          '<button type="button" class="ad-dock-mini-btn" id="ad-shuffle" aria-pressed="false" title="Reproducción aleatoria" aria-label="Reproducción aleatoria">🔀</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  document.body.append(dock);

  const $d = id => dock.querySelector('#' + id);
  const imgEl = $d('ad-cover');
  const titleEl = $d('ad-title');
  const subEl = $d('ad-sub');
  const playBtn = $d('ad-play');
  const fillEl = $d('ad-fill');
  const timeEl = $d('ad-time');
  const progEl = $d('ad-progress');
  const shuffleBtn = $d('ad-shuffle');
  const collapseBtn = $d('ad-collapse');

  function updateCollapseIcon() {
    const min = dock.classList.contains('collapsed');
    collapseBtn.textContent = min ? '▴' : '▾';
    collapseBtn.title = min ? 'Expandir reproductor' : 'Minimizar reproductor';
    collapseBtn.setAttribute('aria-expanded', String(!min));
  }

  function broadcastState() {
    const t = tracks[index];
    const curSec = (playerReady && player && typeof player.getCurrentTime === 'function') ? (player.getCurrentTime() || 0) : 0;
    BeatEngine.setState(
      isPlaying,
      t.youtube,
      curSec,
      () => (playerReady && player && typeof player.getCurrentTime === 'function' ? player.getCurrentTime() : 0)
    );
    const detail = { youtube: t.youtube, playing: isPlaying, title: t.title, album: t.album, time: curSec };
    window.dispatchEvent(new CustomEvent('alexdom-music-state', { detail }));
    const frame = document.querySelector('#inside iframe');
    if (frame?.contentWindow) {
      try {
        frame.contentWindow.postMessage({ type: 'music-state', ...detail }, '*');
      } catch {}
    }
  }

  function saveState(timeSec) {
    try {
      const curTime = typeof timeSec === 'number'
        ? timeSec
        : (playerReady && player && typeof player.getCurrentTime === 'function' ? Math.floor(player.getCurrentTime() || 0) : resumeSeconds);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        youtube: tracks[index].youtube,
        time: curTime,
        shuffle
      }));
    } catch {}
  }

  function renderMeta() {
    const t = tracks[index];
    saveState();
    titleEl.textContent = t.title;
    subEl.textContent = statusNote || (t.album + ' · AlexDom104');
    imgEl.onerror = () => {
      if (t.fallback && imgEl.src !== t.fallback) imgEl.src = t.fallback;
      else imgEl.src = 'Images/Logo.png';
    };
    imgEl.src = t.cover;
    imgEl.alt = t.title;

    dock.classList.toggle('playing', isPlaying);
    playBtn.textContent = isPlaying ? '⏸' : '▶';
    playBtn.title = isPlaying ? 'Pausar' : 'Reproducir';
    playBtn.setAttribute('aria-label', isPlaying ? 'Pausar ' + t.title : 'Reproducir ' + t.title);

    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: t.title,
          artist: 'AlexDom104',
          album: t.album,
          artwork: [{ src: t.cover, sizes: '300x300', type: 'image/jpeg' }]
        });
        navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
      } catch {}
    }
    broadcastState();
  }

  function tickProgress() {
    if (!playerReady || !player || typeof player.getCurrentTime !== 'function') return;
    const cur = player.getCurrentTime() || 0;
    const dur = player.getDuration() || 0;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
    fillEl.style.width = pct.toFixed(2) + '%';
    progEl.setAttribute('aria-valuenow', String(Math.round(pct)));
    timeEl.textContent = fmtTime(cur) + ' / ' + fmtTime(dur);
    if (isPlaying && Math.floor(cur) % 2 === 0) saveState(Math.floor(cur));
  }

  function startTicker() {
    clearInterval(progressTimer);
    tickProgress();
    progressTimer = setInterval(tickProgress, 350);
  }

  function stopTicker() {
    clearInterval(progressTimer);
    progressTimer = 0;
  }

  // ── Carga e inicialización oficial de YouTube IFrame Player API ──
  function createPlayer() {
    if (player || !window.YT || !window.YT.Player) return;
    const vars = {
      autoplay: 0,
      controls: 1,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      enablejsapi: 1
    };
    if (location.protocol !== 'file:') vars.origin = location.origin;

    player = new window.YT.Player('ad-yt-slot', {
      width: '240',
      height: '135',
      videoId: tracks[index].youtube,
      playerVars: vars,
      events: {
        onReady() {
          playerReady = true;
          dock.classList.remove('buffering');
          if (pendingVideoId) {
            const vid = pendingVideoId;
            pendingVideoId = '';
            pendingPlay = false;
            resumeSeconds = 0;
            player.loadVideoById(vid);
          } else if (pendingPlay) {
            pendingPlay = false;
            if (resumeSeconds > 2) {
              player.seekTo(resumeSeconds, true);
              resumeSeconds = 0;
            }
            player.playVideo();
          } else if (resumeSeconds > 2) {
            player.cueVideoById({ videoId: tracks[index].youtube, startSeconds: resumeSeconds });
          }
          tickProgress();
        },
        onStateChange(e) {
          const st = window.YT.PlayerState;
          if (e.data === st.PLAYING) {
            isPlaying = true;
            consecutiveErrors = 0;
            statusNote = '';
            dock.classList.remove('buffering');
            renderMeta();
            startTicker();
          } else if (e.data === st.PAUSED) {
            isPlaying = false;
            dock.classList.remove('buffering');
            renderMeta();
            stopTicker();
            tickProgress();
          } else if (e.data === st.BUFFERING) {
            dock.classList.add('buffering');
            statusNote = 'Cargando pista…';
            renderMeta();
          } else if (e.data === st.ENDED) {
            isPlaying = false;
            stopTicker();
            stepTrack(1, true);
          }
        },
        onError() {
          dock.classList.remove('buffering');
          consecutiveErrors++;
          if (consecutiveErrors < 3 && (isPlaying || pendingPlay)) {
            statusNote = 'Pista restringida · probando siguiente…';
            renderMeta();
            setTimeout(() => stepTrack(1, true), 500);
          } else {
            isPlaying = false;
            pendingPlay = false;
            statusNote = 'Abre en YouTube o elige otra pista';
            renderMeta();
          }
        }
      }
    });
  }

  function ensureYouTubeAPI() {
    if (window.YT && window.YT.Player) {
      createPlayer();
      return;
    }
    if (apiLoading) return;
    apiLoading = true;
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') try { prevReady(); } catch {}
      createPlayer();
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    document.head.append(script);
  }

  function playTrackAt(newIdx, autoPlay = true) {
    index = ((newIdx % tracks.length) + tracks.length) % tracks.length;
    const t = tracks[index];
    statusNote = autoPlay ? 'Cargando pista…' : '';
    fillEl.style.width = '0%';
    timeEl.textContent = '0:00 / 0:00';
    renderMeta();
    ensureYouTubeAPI();

    if (playerReady && player) {
      if (autoPlay) {
        dock.classList.add('buffering');
        player.loadVideoById(t.youtube);
      } else {
        player.cueVideoById(t.youtube);
      }
    } else if (autoPlay) {
      dock.classList.add('buffering');
      pendingVideoId = t.youtube;
      pendingPlay = true;
    }
  }

  function stepTrack(dir, forcePlay = isPlaying) {
    if (shuffle && tracks.length > 1) {
      let pick = index;
      while (pick === index) pick = Math.floor(Math.random() * tracks.length);
      playTrackAt(pick, forcePlay);
      return;
    }
    playTrackAt(index + dir, forcePlay);
  }

  function togglePlay() {
    ensureYouTubeAPI();
    if (!playerReady || !player) {
      pendingPlay = true;
      dock.classList.add('buffering');
      statusNote = 'Iniciando reproductor…';
      renderMeta();
      return;
    }
    if (isPlaying) {
      player.pauseVideo();
    } else {
      dock.classList.add('buffering');
      statusNote = 'Reproduciendo…';
      renderMeta();
      player.playVideo();
    }
  }

  function pausePlayback() {
    pendingPlay = false;
    pendingVideoId = '';
    if (playerReady && player && isPlaying) {
      player.pauseVideo();
    }
  }

  function playByYoutube(youtube) {
    if (!youtube) return false;
    const found = byYoutube.get(youtube);
    if (found === undefined) return false;
    if (found === index && playerReady && player) {
      if (!isPlaying) player.playVideo();
      return true;
    }
    playTrackAt(found, true);
    return true;
  }

  // ── Eventos de botones ──
  playBtn.onclick = togglePlay;
  $d('ad-prev').onclick = () => stepTrack(-1, true);
  $d('ad-next').onclick = () => stepTrack(1, true);

  shuffleBtn.setAttribute('aria-pressed', String(shuffle));
  shuffleBtn.onclick = () => {
    shuffle = !shuffle;
    shuffleBtn.setAttribute('aria-pressed', String(shuffle));
    saveState();
  };
  window.addEventListener('pagehide', () => saveState());

  collapseBtn.onclick = () => {
    dock.classList.toggle('collapsed');
    updateCollapseIcon();
  };

  $d('ad-cover-btn').onclick = () => {
    if (dock.classList.contains('collapsed')) {
      dock.classList.remove('collapsed');
      updateCollapseIcon();
      return;
    }
    if (typeof go === 'function' && !/musica\.html/i.test(location.pathname)) go('musica.html');
  };

  function seekFromEvent(clientX) {
    if (!playerReady || !player || typeof player.getDuration !== 'function') return;
    const dur = player.getDuration();
    if (!dur) return;
    const r = progEl.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    player.seekTo(dur * ratio, true);
    fillEl.style.width = (ratio * 100).toFixed(2) + '%';
    timeEl.textContent = fmtTime(dur * ratio) + ' / ' + fmtTime(dur);
  }

  progEl.onclick = e => seekFromEvent(e.clientX);
  progEl.onkeydown = e => {
    if (!playerReady || !player) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const cur = player.getCurrentTime() || 0;
      const dur = player.getDuration() || 0;
      player.seekTo(Math.max(0, Math.min(dur, cur + (e.key === 'ArrowRight' ? 10 : -10))), true);
      tickProgress();
    }
  };

  // Soporte para teclas multimedia del sistema (MediaSession)
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', () => { if (!isPlaying) togglePlay(); });
      navigator.mediaSession.setActionHandler('pause', pausePlayback);
      navigator.mediaSession.setActionHandler('previoustrack', () => stepTrack(-1, true));
      navigator.mediaSession.setActionHandler('nexttrack', () => stepTrack(1, true));
    } catch {}
  }

  // Escuchar órdenes desde musica.html embebido en #viewer
  window.addEventListener('message', event => {
    if (event.origin !== location.origin && !(location.protocol === 'file:' && event.origin === 'null')) return;
    if (event.data?.type !== 'music-cmd') return;
    const { cmd, youtube } = event.data;
    if (cmd === 'play') playByYoutube(youtube);
    else if (cmd === 'pause') pausePlayback();
    else if (cmd === 'toggle') togglePlay();
    else if (cmd === 'sync') broadcastState();
  });

  window.AlexDomMusicDock = {
    playByYoutube,
    pause: pausePlayback,
    toggle: togglePlay,
    next: () => stepTrack(1, true),
    prev: () => stepTrack(-1, true),
    getState: () => ({ youtube: tracks[index].youtube, playing: isPlaying, title: tracks[index].title, album: tracks[index].album })
  };

  updateCollapseIcon();
  renderMeta();

  // Precalentar la API oficial de YouTube en segundo plano sin reproducir audio
  // para que el primer clic en ▶ arranque inmediatamente.
  if (document.readyState === 'complete') {
    setTimeout(ensureYouTubeAPI, 400);
  } else {
    window.addEventListener('load', () => setTimeout(ensureYouTubeAPI, 400), { once: true });
  }
})();
