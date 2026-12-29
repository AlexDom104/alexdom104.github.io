'use strict';
// Reproductor musical flotante inferior derecho — AlexDom104
// Utiliza exclusivamente la API oficial de YouTube IFrame Player sobre el catálogo verificado (catalogo.js).
(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const rootStyle = document.documentElement.style;

  // Motor de pulso rítmico conectado a las curvas reales de graves e intensidad preanalizadas (beats/a*.json).
  const BeatEngine = (() => {
    const albumCache = new Map();
    const albumPending = new Map();
    let active = false;
    let bpm = 114;
    let currentYt = '';
    let currentAlbumIdx = -1;
    let currentEnv = null; // { k: string, e: string, hz: number }
    let baseTime = 0;
    let durationSec = 180;
    let syncStamp = 0;
    let lastPlayerTime = -1;
    let kick = 0;
    let energy = 0;
    let raf = 0;
    let getRealTime = null;
    let getRealDur = null;

    function decodeHexArray(str) {
      const n = str ? str.length : 0;
      const out = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const c = str.charCodeAt(i);
        out[i] = (c >= 48 && c <= 57) ? (c - 48) / 15 : (c >= 97 && c <= 102) ? (c - 87) / 15 : 0;
      }
      return out;
    }

    function getDecodedEnv(data, ytId) {
      const t = data?.tracks?.[ytId];
      if (!t || !t.k) return null;
      if (!t._dk) {
        t._dk = decodeHexArray(t.k);
        t._de = decodeHexArray(t.e);
      }
      return { k: t._dk, e: t._de, hz: data.hz || 10 };
    }

    function loadAlbumBeats(aIdx, ytId) {
      if (aIdx === undefined || aIdx === null || aIdx < 0 || location.protocol === 'file:') return;
      if (albumCache.has(aIdx)) {
        const data = albumCache.get(aIdx);
        if (currentYt === ytId) currentEnv = getDecodedEnv(data, ytId);
        return;
      }
      if (!albumPending.has(aIdx)) {
        albumPending.set(
          aIdx,
          fetch('beats/a' + aIdx + '.json')
            .then(r => (r.ok ? r.json() : null))
            .catch(() => null)
            .then(data => {
              albumCache.set(aIdx, data);
              albumPending.delete(aIdx);
              if (data && currentAlbumIdx === aIdx && currentYt) {
                currentEnv = getDecodedEnv(data, currentYt);
              }
              return data;
            })
        );
      } else {
        albumPending.get(aIdx).then(data => {
          if (data && currentYt === ytId) currentEnv = getDecodedEnv(data, ytId);
        });
      }
    }

    function bpmFromId(id) {
      let h = 0;
      const s = String(id || 'alexdom');
      for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
      return 102 + (h % 24);
    }

    function sectionIntensity(progress) {
      if (progress < 0.08) return 0.32 + (progress / 0.08) * 0.32;
      if (progress < 0.26) return 0.58 + 0.14 * Math.sin(((progress - 0.08) / 0.18) * Math.PI);
      if (progress < 0.45) return 0.88 + 0.12 * Math.sin(((progress - 0.26) / 0.19) * Math.PI);
      if (progress < 0.62) return 0.48 + ((progress - 0.45) / 0.17) * 0.36;
      if (progress < 0.88) return 0.92 + 0.08 * Math.sin(((progress - 0.62) / 0.26) * Math.PI);
      return Math.max(0.22, 0.85 * (1 - (progress - 0.88) / 0.12));
    }

    function publish() {
      window.AlexDomBeat = { playing: active, kick, energy, bpm, real: !!currentEnv };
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
          if (Number.isFinite(rt) && rt >= 0) {
            // Re-sincroniza cuando YouTube avanza o el usuario hace seek, manteniendo 60fps suaves entre ticks
            if (Math.abs(rt - lastPlayerTime) > 0.015 || Math.abs(rt - t) > 0.35) {
              lastPlayerTime = rt;
              baseTime = rt;
              syncStamp = now;
              t = rt;
            }
          }
        }
        if (typeof getRealDur === 'function') {
          const rd = getRealDur();
          if (Number.isFinite(rd) && rd > 10) durationSec = rd;
        }

        let targetKick = 0;
        let targetEnergy = 0;
        if (currentEnv && currentEnv.k && currentEnv.k.length > 2) {
          const pos = Math.max(0, t * currentEnv.hz);
          const i0 = Math.min(currentEnv.k.length - 1, Math.floor(pos));
          const i1 = Math.min(currentEnv.k.length - 1, i0 + 1);
          const f = pos - Math.floor(pos);
          const k0 = currentEnv.k[i0], k1 = currentEnv.k[i1];
          const e0 = currentEnv.e[i0], e1 = currentEnv.e[i1];
          targetKick = k0 + (k1 - k0) * f;
          targetEnergy = e0 + (e1 - e0) * f;
        } else {
          const progress = Math.max(0, Math.min(1, t / Math.max(30, durationSec)));
          const secInt = sectionIntensity(progress);
          const beatPos = t * (bpm / 60);
          const beatInBar = Math.floor(beatPos) % 4;
          const barAccent = beatInBar === 0 ? 1.0 : (beatInBar === 2 ? 0.82 : 0.54);
          const frac = beatPos - Math.floor(beatPos);
          const env = frac < 0.12 ? (frac / 0.12) : Math.pow(1 - (frac - 0.12) / 0.88, 2.4);
          targetKick = Math.min(1, env * barAccent * secInt * 1.15);
          const phraseWave = 0.5 + 0.5 * Math.sin(beatPos * (Math.PI / 8));
          targetEnergy = Math.min(1, secInt * (0.65 + 0.35 * phraseWave));
        }

        kick += (targetKick - kick) * (targetKick > kick ? 0.62 : 0.24);
        energy += (targetEnergy - energy) * 0.22;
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

    function setState(playing, youtubeId, currentTimeSec, timeProvider, durProvider, durVal, albumIdx) {
      active = !!playing && !reducedMotion.matches;
      if (youtubeId && youtubeId !== currentYt) {
        currentYt = youtubeId;
        bpm = bpmFromId(youtubeId);
        currentEnv = null;
        lastPlayerTime = -1;
      }
      if (Number.isInteger(albumIdx) && albumIdx >= 0) {
        currentAlbumIdx = albumIdx;
        if (currentYt) loadAlbumBeats(albumIdx, currentYt);
      }
      if (Number.isFinite(currentTimeSec)) {
        baseTime = currentTimeSec;
        syncStamp = performance.now();
      }
      if (Number.isFinite(durVal) && durVal > 10) durationSec = durVal;
      if (timeProvider !== undefined) getRealTime = timeProvider;
      if (durProvider !== undefined) getRealDur = durProvider;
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
    return { setState, bpmFromId, preloadAlbum: aIdx => loadAlbumBeats(aIdx, '') };
  })();

  const isEmbeddedInPortal = window.self !== window.top;

  // Si cualquier página corre embebida dentro de #viewer del portal principal, delega al dock persistente del padre
  // para evitar duplicados y mantener la reproducción continua sin cortes al cambiar de orbe o sección.
  if (isEmbeddedInPortal) {
    let lastState = { youtube: '', playing: false };
    window.addEventListener('message', event => {
      if (event.data?.type === 'music-state') {
        lastState = { youtube: event.data.youtube || '', playing: !!event.data.playing };
        BeatEngine.setState(lastState.playing, lastState.youtube, Number(event.data.time) || 0, null, null, Number(event.data.duration) || 180, Number.isInteger(event.data.albumIdx) ? event.data.albumIdx : -1);
        window.dispatchEvent(new CustomEvent('alexdom-music-state', { detail: lastState }));
      }
    });
    window.AlexDomMusicDock = {
      playByYoutube(youtube) {
        if (!youtube) return false;
        window.parent.postMessage({ type: 'music-cmd', cmd: 'play', youtube }, '*');
        return true;
      },
      cueByYoutube(youtube) {
        if (!youtube) return false;
        window.parent.postMessage({ type: 'music-cmd', cmd: 'cue', youtube }, '*');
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
        albumIdx: a,
        cover: t.cover || album.cover || album.fallback || 'Images/Logo.png',
        fallback: album.fallback || 'Images/Logo.png',
        key: a + '-' + i
      }))
  );

  if (!tracks.length) return;

  const byYoutube = new Map(tracks.map((t, idx) => [t.youtube, idx]));
  const SESSION_KEY = 'alexdom_dock_state';
  const PREFS_KEY = 'alexdom_dock_prefs';
  const savedSession = (() => {
    try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || '{}') || {}; } catch { return {}; }
  })();
  const savedPrefs = (() => {
    try { return JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') || {}; } catch { return {}; }
  })();

  // En cada nueva visita elige una canción aleatoria; dentro de la misma sesión continúa la pista actual.
  const hasSessionTrack = byYoutube.has(savedSession.youtube);
  let index = hasSessionTrack ? byYoutube.get(savedSession.youtube) : Math.floor(Math.random() * tracks.length);
  let resumeSeconds = hasSessionTrack && Number(savedSession.time) > 0 ? Number(savedSession.time) : 0;
  let userPaused = !!savedSession.userPaused;
  let shuffle = typeof savedPrefs.shuffle === 'boolean' ? savedPrefs.shuffle : true;
  let volume = Number.isFinite(Number(savedPrefs.volume)) ? Math.max(0, Math.min(100, Number(savedPrefs.volume))) : 65;
  let muted = !!savedPrefs.muted;
  let player = null;
  let apiLoading = false;
  let playerReady = false;
  let isPlaying = false;
  let pendingPlay = !userPaused;
  let pendingVideoId = '';
  let consecutiveErrors = 0;
  let progressTimer = 0;
  let statusNote = userPaused ? '' : 'Música aleatoria lista · toca o pulsa ▶';
  let unlockAttached = false;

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
  const startCollapsed = typeof savedPrefs.collapsed === 'boolean'
    ? savedPrefs.collapsed
    : matchMedia('(max-width: 720px), (max-height: 520px)').matches;
  if (startCollapsed) dock.classList.add('collapsed');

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
          '<div class="ad-vol-wrap">' +
            '<button type="button" class="ad-dock-mini-btn" id="ad-mute" title="Silenciar o activar sonido" aria-label="Silenciar o activar sonido">🔊</button>' +
            '<input type="range" class="ad-vol-slider" id="ad-vol" min="0" max="100" step="1" aria-label="Volumen">' +
          '</div>' +
          '<button type="button" class="ad-dock-mini-btn" id="ad-shuffle" aria-pressed="true" title="Reproducción aleatoria" aria-label="Reproducción aleatoria">🔀</button>' +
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
  const muteBtn = $d('ad-mute');
  const volSlider = $d('ad-vol');
  const collapseBtn = $d('ad-collapse');

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        volume,
        muted,
        shuffle,
        collapsed: dock.classList.contains('collapsed')
      }));
    } catch {}
  }

  function applyVolumeUI() {
    const eff = muted ? 0 : volume;
    volSlider.value = String(eff);
    volSlider.style.setProperty('--vol-pct', eff + '%');
    muteBtn.textContent = eff === 0 ? '🔇' : eff <= 50 ? '🔉' : '🔊';
    muteBtn.setAttribute('aria-pressed', String(muted || eff === 0));
    muteBtn.title = (muted || eff === 0) ? 'Activar sonido' : 'Silenciar (' + eff + '%)';
  }

  function applyVolumeToPlayer() {
    if (!playerReady || !player) return;
    try {
      if (muted || volume === 0) {
        player.mute();
      } else {
        player.unMute();
        player.setVolume(volume);
      }
    } catch {}
  }

  function updateCollapseIcon() {
    const min = dock.classList.contains('collapsed');
    collapseBtn.textContent = min ? '▴' : '▾';
    collapseBtn.title = min ? 'Expandir reproductor' : 'Minimizar reproductor';
    collapseBtn.setAttribute('aria-expanded', String(!min));
  }

  function broadcastState() {
    const t = tracks[index];
    const curSec = (playerReady && player && typeof player.getCurrentTime === 'function') ? (player.getCurrentTime() || 0) : 0;
    const durSec = (playerReady && player && typeof player.getDuration === 'function') ? (player.getDuration() || 180) : 180;
    BeatEngine.setState(
      isPlaying,
      t.youtube,
      curSec,
      () => (playerReady && player && typeof player.getCurrentTime === 'function' ? player.getCurrentTime() : 0),
      () => (playerReady && player && typeof player.getDuration === 'function' ? player.getDuration() : 180),
      durSec,
      t.albumIdx
    );
    const detail = { youtube: t.youtube, playing: isPlaying, title: t.title, album: t.album, albumIdx: t.albumIdx, time: curSec, duration: durSec };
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
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        youtube: tracks[index].youtube,
        time: curTime,
        userPaused
      }));
    } catch {}
  }

  let lastRenderedYt = '';
  let lastPreloadedCover = '';

  function preloadNextTrackAssets() {
    const nextIdx = (index + 1) % tracks.length;
    const nt = tracks[nextIdx];
    if (!nt) return;
    if (nt.cover && nt.cover !== lastPreloadedCover) {
      lastPreloadedCover = nt.cover;
      const pre = new Image();
      pre.decoding = 'async';
      pre.src = nt.cover;
    }
    if (nt.albumIdx !== tracks[index].albumIdx) {
      BeatEngine.preloadAlbum(nt.albumIdx);
    }
  }

  function renderMeta() {
    const t = tracks[index];
    saveState();
    titleEl.textContent = t.title;
    subEl.textContent = statusNote || (t.album + ' · AlexDom104');

    const trackChanged = lastRenderedYt !== t.youtube;
    if (trackChanged) {
      lastRenderedYt = t.youtube;
      imgEl.decoding = 'async';
      imgEl.onerror = () => {
        if (t.fallback && imgEl.src !== t.fallback) imgEl.src = t.fallback;
        else imgEl.src = 'Images/Logo.png';
      };
      imgEl.src = t.cover;
      imgEl.alt = t.title;
      preloadNextTrackAssets();
    }

    dock.classList.toggle('playing', isPlaying);
    playBtn.textContent = isPlaying ? '⏸' : '▶';
    playBtn.title = isPlaying ? 'Pausar' : 'Reproducir';
    playBtn.setAttribute('aria-label', isPlaying ? 'Pausar ' + t.title : 'Reproducir ' + t.title);

    if ('mediaSession' in navigator) {
      try {
        if (trackChanged) {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: t.title,
            artist: 'AlexDom104',
            album: t.album,
            artwork: [{ src: t.cover, sizes: '300x300', type: 'image/jpeg' }]
          });
        }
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
          applyVolumeToPlayer();
          if (pendingVideoId) {
            const vid = pendingVideoId;
            pendingVideoId = '';
            pendingPlay = false;
            resumeSeconds = 0;
            player.loadVideoById({ videoId: vid, suggestedQuality: 'small' });
          } else if (pendingPlay && !userPaused) {
            pendingPlay = false;
            if (resumeSeconds > 2) {
              player.seekTo(resumeSeconds, true);
              resumeSeconds = 0;
            }
            player.playVideo();
            // Si el navegador bloqueó el autoplay con sonido antes del primer gesto,
            // desbloquear automáticamente en el primer toque/clic del usuario en cualquier parte.
            setTimeout(() => {
              if (!isPlaying && !userPaused) attachAutoplayUnlock();
            }, 900);
          } else if (resumeSeconds > 2) {
            player.cueVideoById({ videoId: tracks[index].youtube, startSeconds: resumeSeconds, suggestedQuality: 'small' });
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
        player.loadVideoById({ videoId: t.youtube, suggestedQuality: 'small' });
      } else {
        player.cueVideoById({ videoId: t.youtube, suggestedQuality: 'small' });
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

  function attachAutoplayUnlock() {
    if (unlockAttached || isPlaying || userPaused) return;
    unlockAttached = true;
    const unlock = e => {
      unlockAttached = false;
      window.removeEventListener('pointerdown', unlock, true);
      window.removeEventListener('keydown', unlock, true);
      if (isPlaying || userPaused) return;
      if (e.target && e.target.closest && e.target.closest('#ad-play, #ad-mute')) return;
      ensureYouTubeAPI();
      if (playerReady && player) {
        applyVolumeToPlayer();
        player.playVideo();
      } else {
        pendingPlay = true;
      }
    };
    window.addEventListener('pointerdown', unlock, true);
    window.addEventListener('keydown', unlock, true);
  }

  function togglePlay() {
    ensureYouTubeAPI();
    if (!playerReady || !player) {
      userPaused = false;
      pendingPlay = true;
      dock.classList.add('buffering');
      statusNote = 'Iniciando reproductor…';
      renderMeta();
      return;
    }
    if (isPlaying) {
      userPaused = true;
      statusNote = '';
      saveState();
      player.pauseVideo();
    } else {
      userPaused = false;
      applyVolumeToPlayer();
      dock.classList.add('buffering');
      statusNote = 'Reproduciendo…';
      renderMeta();
      player.playVideo();
    }
  }

  function pausePlayback() {
    userPaused = true;
    pendingPlay = false;
    pendingVideoId = '';
    saveState();
    if (playerReady && player && isPlaying) {
      player.pauseVideo();
    }
  }

  function playByYoutube(youtube) {
    if (!youtube) return false;
    userPaused = false;
    const found = byYoutube.get(youtube);
    if (found === undefined) return false;
    if (found === index && playerReady && player) {
      applyVolumeToPlayer();
      if (!isPlaying) player.playVideo();
      return true;
    }
    playTrackAt(found, true);
    return true;
  }

  function cueByYoutube(youtube) {
    if (!youtube) return false;
    const found = byYoutube.get(youtube);
    if (found === undefined || found === index) return false;
    playTrackAt(found, isPlaying);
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
    savePrefs();
  };

  muteBtn.onclick = () => {
    if (muted || volume === 0) {
      muted = false;
      if (volume === 0) volume = 65;
    } else {
      muted = true;
    }
    applyVolumeUI();
    applyVolumeToPlayer();
    savePrefs();
  };

  volSlider.oninput = () => {
    volume = Math.max(0, Math.min(100, Number(volSlider.value)));
    muted = volume === 0;
    applyVolumeUI();
    applyVolumeToPlayer();
    savePrefs();
  };

  window.addEventListener('pagehide', () => { saveState(); savePrefs(); });

  collapseBtn.onclick = () => {
    dock.classList.toggle('collapsed');
    updateCollapseIcon();
    savePrefs();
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
    else if (cmd === 'cue') cueByYoutube(youtube);
    else if (cmd === 'pause') pausePlayback();
    else if (cmd === 'toggle') togglePlay();
    else if (cmd === 'sync') broadcastState();
  });

  window.AlexDomMusicDock = {
    playByYoutube,
    cueByYoutube,
    pause: pausePlayback,
    toggle: togglePlay,
    next: () => stepTrack(1, true),
    prev: () => stepTrack(-1, true),
    getState: () => ({ youtube: tracks[index].youtube, playing: isPlaying, title: tracks[index].title, album: tracks[index].album })
  };

  applyVolumeUI();
  updateCollapseIcon();
  renderMeta();
  if (!userPaused) attachAutoplayUnlock();

  // Precalentar la API oficial de YouTube y las curvas de graves después del render inicial
  // para no competir con la carga visual de la página (o de inmediato si el usuario interactúa antes).
  const idle = window.requestIdleCallback || (fn => setTimeout(fn, 260));
  const warmUp = () => {
    idle(() => {
      ensureYouTubeAPI();
      BeatEngine.preloadAlbum(tracks[index].albumIdx);
    });
  };
  if (document.readyState === 'complete') warmUp();
  else window.addEventListener('load', warmUp, { once: true });
})();
