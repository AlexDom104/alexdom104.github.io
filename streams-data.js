'use strict';
// Fuente centralizada y editable para el universo Streams / Comunidad de AlexDom104.
// Edita este archivo para actualizar enlaces, videos destacados, avisos o próximos eventos
// sin tocar la estructura HTML de canales, redes, música o sorteos.

const ALEXDOM_STREAMS = {
  brand: {
    name: 'AlexDom104',
    creator: 'Alexis Enrique Pérez Escalante',
    tagline: 'Directos · Gaming · Música · Comunidad',
    bio: 'Directos de gaming con mods, tecnología, IA creativa, música original y sorteos en vivo. El nombre AlexDom104 nació alrededor de 2011 uniendo Alexis, Dominic Santiago (Gears of War) y el Spartan Frederic-104 (Halo).',
    avatar: 'Images/Logo.png',
    wordmark: 'Images/AlexDom104.png',
    beacons: 'https://beacons.ai/alexdom104',
    contactEmail: 'alexis_enrique97@outlook.com',
    whatsapp: 'https://wa.me/message/HWRBARPCG3FXI1'
  },

  // Endpoints públicos de solo lectura (sin claves ni credenciales).
  // Si no responden o el canal está desconectado, la interfaz muestra estado real sin inventar cifras.
  liveConfig: {
    twitchUser: 'alexdom104',
    kickUser: 'alexdom104',
    youtubeChannelId: 'UCXDemKZx6ILT6fpl1yxHGaw',
    youtubeUploadsPlaylist: 'UUXDemKZx6ILT6fpl1yxHGaw',
    youtubeMusicChannelId: 'UCANqZo-6QJBdv3mSHog1pzw',
    decapiBase: 'https://decapi.me/twitch',
    raffleScriptUrl: 'https://script.google.com/macros/s/AKfycbzd7jS6iSwd6z4sCVJW-DLtTzwq12a1s8JI2uCpnsFJug7_dP1FTzJ5Wg9kWjM7cJ8emg/exec'
  },

  // Videos públicos reales verificados del canal @alexdom104 (YouTube).
  featuredVideos: [
    {
      id: 'uMabIS06es0',
      title: 'CATCAR | Jugando un juego raro',
      date: '2026-12-28',
      tag: 'Reciente',
      category: 'Gaming'
    },
    {
      id: 'bOQ1kC9fUbo',
      title: 'RimWorld | Directo 10 · Run con Mods (RimConnect)',
      date: '2026-12-26',
      tag: 'Directo',
      category: 'RimWorld'
    },
    {
      id: 'ASfQCMZZJ10',
      title: 'Stellaris | Partida rápida con amigos',
      date: '2026-12-25',
      tag: 'Co-op',
      category: 'Estrategia'
    },
    {
      id: '_zqVC7Je040',
      title: 'ARC Raiders | Ya se me da mejor este juego',
      date: '2026-12-21',
      tag: 'Gameplay',
      category: 'Shooter'
    },
    {
      id: 'cwGxlomWW18',
      title: 'American Truck Simulator | Paseando con amigos',
      date: '2026-12-18',
      tag: 'Chill',
      category: 'Simulación'
    },
    {
      id: '6iBdEzurotc',
      title: 'Grand Theft Auto VI | Directo 17',
      date: '2026-12-14',
      tag: 'Serie',
      category: 'GTA VI'
    },
    {
      id: 'ri2sHPVG-MQ',
      title: 'Video Intro 2025 · AlexDom104',
      date: '2025-01-01',
      tag: 'Intro',
      category: 'Canal'
    }
  ],

  // Próximas actividades / agenda editable (sin horarios ficticios).
  communityBoard: [
    {
      badge: 'Twitch + Kick',
      title: 'Avisos de directo en vivo',
      detail: 'Los horarios de cada transmisión y partidas con mods (RimWorld, GTA VI, Stellaris, ARC Raiders) se anuncian al momento en Discord y Twitch.',
      actionLabel: 'Unirme a Discord',
      url: 'https://discord.gg/mQMZhHz2SG'
    },
    {
      badge: 'Comando !ticket',
      title: 'Tickets de sorteos en directo',
      detail: 'Canjea hasta 5 tickets por directo en el chat de Twitch con !ticket. Cada ticket suma 2 puntos acumulables al sorteo activo.',
      actionLabel: 'Ir a Sorteos',
      internal: 'sorteos.html'
    },
    {
      badge: 'Discografía',
      title: 'Álbum más reciente: Podría',
      detail: '16 pistas estrenadas el 19 de noviembre de 2026, junto con 23 lanzamientos verificados (276 canciones en español e inglés).',
      actionLabel: 'Escuchar ahora',
      internal: 'musica.html'
    }
  ],

  // Directorio unificado de plataformas (una sola fuente para Canales, Redes y Sorteos).
  platforms: {
    streams: [
      { id: 'twitch', name: 'Twitch', handle: 'twitch.tv/alexdom104', desc: 'Directos principales, chat y !ticket', url: 'https://twitch.tv/alexdom104', icon: 'Images/Twitch.png', accent: '#9146ff', primary: true },
      { id: 'youtube', name: 'YouTube', handle: '@alexdom104', desc: 'Directos completos, series y videos', url: 'https://www.youtube.com/@alexdom104', icon: 'Images/Youtube.png', accent: '#ff2b2b', primary: true },
      { id: 'kick', name: 'Kick', handle: 'kick.com/alexdom104', desc: 'Multitransmisión en vivo', url: 'https://kick.com/alexdom104', icon: 'Images/KICK.png', accent: '#53fc18', primary: true },
      { id: 'tiktok', name: 'TikTok', handle: '@alexdom104', desc: 'Clips verticales y momentos del stream', url: 'https://www.tiktok.com/@alexdom104', icon: 'Images/TikTok.png', accent: '#00f2ea', primary: true },
      { id: 'trovo', name: 'Trovo', handle: 'trovo.live/alexdom104', desc: 'Señal alternativa de directos', url: 'https://trovo.live/alexdom104', icon: 'Images/Trovo.png', accent: '#1cad60', primary: false },
      { id: 'dlive', name: 'DLive', handle: 'dlive.tv/alexdom104', desc: 'Canal secundario de transmisión', url: 'https://dlive.tv/alexdom104', icon: 'Images/Dlive.png', accent: '#f9b900', primary: false }
    ],
    social: [
      { id: 'discord', name: 'Discord', handle: 'discord.gg/mQMZhHz2SG', desc: 'Servidor oficial, avisos y comunidad', url: 'https://discord.gg/mQMZhHz2SG', icon: 'Images/Discord.png', accent: '#5865f2', primary: true },
      { id: 'instagram', name: 'Instagram', handle: '@alexdom104', desc: 'Fotos, historias y anuncios', url: 'https://instagram.com/alexdom104', icon: 'Images/Instagram.png', accent: '#e1306c', primary: true },
      { id: 'x', name: 'X / Twitter', handle: '@alexdom104', desc: 'Avisos rápidos y conversación', url: 'https://x.com/alexdom104', icon: 'Images/X.png', accent: '#70ddd8', primary: false },
      { id: 'facebook', name: 'Facebook', handle: 'AlexDom104.of', desc: 'Página oficial de la comunidad', url: 'https://www.facebook.com/AlexDom104.of', icon: 'Images/Facebook.png', accent: '#1877f2', primary: false }
    ],
    music: [
      { id: 'spotify', name: 'Spotify', handle: 'AlexDom104', desc: 'Discografía y álbumes oficiales', url: 'https://open.spotify.com/intl-es/artist/7kD3un8373bNUjDK2dQYKt', icon: 'Images/Spotify.png', accent: '#1db954' },
      { id: 'ytmusic', name: 'YouTube Music', handle: 'AlexDom104', desc: 'Listas de lanzamientos verificadas', url: 'https://music.youtube.com/channel/UCANqZo-6QJBdv3mSHog1pzw', icon: 'Images/youtube Music.png', accent: '#ff0033' },
      { id: 'apple', name: 'Apple Music', handle: 'AlexDom104', desc: 'Catálogo en audio lossless', url: 'https://music.apple.com/mx/artist/alexdom104/1771783840', icon: 'Images/Apple Music.png', accent: '#fa2d55' },
      { id: 'deezer', name: 'Deezer', handle: 'AlexDom104', desc: 'Álbumes, EP y sencillos', url: 'https://www.deezer.com/es/artist/284377331', icon: 'Images/Deezer.png', accent: '#a238ff' },
      { id: 'amazon', name: 'Amazon Music', handle: 'AlexDom104', desc: 'Streaming oficial', url: 'https://music.amazon.com/artists/alexdom104', icon: 'Images/amazon music.png', accent: '#00a8e1' },
      { id: 'soundcloud', name: 'SoundCloud', handle: 'alexdom104', desc: 'Pistas y demos', url: 'https://soundcloud.com/alexdom104', icon: 'Images/Soundcloud.png', accent: '#ff5500' },
      { id: 'tidal', name: 'Tidal', handle: 'AlexDom104', desc: 'Catálogo de alta fidelidad', url: 'https://tidal.com/artist/50824123', icon: '', faIcon: 'fas fa-water', accent: '#70ddd8' },
      { id: 'bandcamp', name: 'Bandcamp', handle: 'alexdom104.bandcamp.com', desc: 'Lanzamientos independientes', url: 'https://alexdom104.bandcamp.com', icon: '', faIcon: 'fab fa-bandcamp', accent: '#1da0c3' }
    ],
    support: [
      { id: 'patreon', name: 'Patreon', handle: 'patreon.com/alexdom104', desc: 'Membresías y apoyo mensual', url: 'https://patreon.com/alexdom104', icon: 'Images/Patreon.png', accent: '#ff424d' },
      { id: 'kofi', name: 'Ko-fi', handle: 'ko-fi.com/alexdom104', desc: 'Invítame un café sin suscripción', url: 'https://ko-fi.com/alexdom104', icon: 'Images/Ko-fi.png', accent: '#13c3ff' },
      { id: 'paypal', name: 'PayPal', handle: 'paypal.me/alexdom104', desc: 'Aportación directa', url: 'https://paypal.me/alexdom104', icon: '', faIcon: 'fab fa-paypal', accent: '#0070ba' }
    ],
    adult18: [
      { id: 'fansly', name: 'Fansly', handle: 'fansly.com/alexdom104', desc: 'Contenido exclusivo +18', url: 'https://fansly.com/alexdom104', icon: 'Images/Fansly.png', accent: '#1da1f2' },
      { id: 'onlyfans', name: 'OnlyFans', handle: 'onlyfans.com/alexdom104', desc: 'Contenido exclusivo +18', url: 'https://onlyfans.com/alexdom104', icon: 'Images/OnlyFans.png', accent: '#00aff0' }
    ],
    contact: [
      { id: 'whatsapp', name: 'WhatsApp', handle: 'Respuesta rápida', url: 'https://wa.me/message/HWRBARPCG3FXI1', icon: 'Images/Whatsapp.png', accent: '#25d366' },
      { id: 'telegram', name: 'Telegram', handle: '@alexdom104', url: 'https://t.me/alexdom104', icon: 'Images/Telegram.png', accent: '#2ca5e0' },
      { id: 'discord', name: 'Discord', handle: 'Servidor AlexDom104', url: 'https://discord.gg/mQMZhHz2SG', icon: 'Images/Discord.png', accent: '#5865f2' }
    ]
  }
};

// Helper de estado en vivo real para Twitch (con caché breve en sessionStorage para rendimiento).
async function fetchAlexDomLiveStatus() {
  const CACHE_KEY = 'alexdom_twitch_live_v1';
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
    if (cached && Date.now() - cached.ts < 90000) return cached;
  } catch {}

  const base = ALEXDOM_STREAMS.liveConfig.decapiBase;
  const user = ALEXDOM_STREAMS.liveConfig.twitchUser;
  const getText = async endpoint => {
    const res = await fetch(`${base}/${endpoint}/${user}`, { signal: AbortSignal.timeout(7000) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return (await res.text()).trim();
  };

  try {
    const [uptime, title, game] = await Promise.all([
      getText('uptime'),
      getText('title').catch(() => ''),
      getText('game').catch(() => '')
    ]);
    const cleanUptime = uptime || '';
    const isError = /error|not found|unable|invalid/i.test(cleanUptime);
    const isOffline = !cleanUptime || /offline/i.test(cleanUptime);
    const status = {
      ok: !isError,
      live: !isError && !isOffline,
      uptime: !isError && !isOffline ? cleanUptime : '',
      title: !/error|not found/i.test(title) ? title : '',
      game: !/error|not found/i.test(game) ? game : '',
      ts: Date.now()
    };
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(status)); } catch {}
    return status;
  } catch {
    return { ok: false, live: false, uptime: '', title: '', game: '', ts: Date.now() };
  }
}
