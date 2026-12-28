'use strict';
const el = id => document.getElementById(id);
const songs = discografia.flatMap((album,a)=>album.tracks.map((t,i)=>({...t,a,i,key:a+'-'+i})));
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/remix/g,'alternate mix');
let current, albumIndex, visible=[];
function create(tag, text, cls) {
  const node=document.createElement(tag);
  if(text) node.textContent=text;
  if(cls) node.className=cls;
  return node;
}
function link(label,url){
  const a=create('a',label);
  a.dataset.copy=url;a.setAttribute('role','button');a.tabIndex=0;a.title='Copiar enlace';
  return a;
}
discografia.forEach((album,i)=>{
  el('jump').append(new Option(album.name,i));
  const b=create('button');
  const art=create('span',null,'sleeve');
  const img=create('img');
  img.alt='';img.onerror=()=>{if(album.fallback && img.src!==album.fallback)img.src=album.fallback;else img.remove()};img.src=album.cover;
  art.append(create('b',String(i+1).padStart(2,'0')),img);
  b.append(art,create('strong',album.name),create('small',album.tracks.length+' pistas'));
  b.onclick=()=>choose(i);
  el('shelf').append(b);
});
const shelf=el('shelf');
const smooth=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
function slide(dir){
  shelf.scrollBy({left:dir*(shelf.children[0].offsetWidth+14)*Math.max(1,Math.floor(shelf.clientWidth/(shelf.children[0].offsetWidth+14))),behavior:smooth});
}
function limits(){
  el('left').disabled=shelf.scrollLeft<1;
  el('right').disabled=shelf.scrollLeft+shelf.clientWidth>=shelf.scrollWidth-2;
}
el('left').onclick=()=>slide(-1);
el('right').onclick=()=>slide(1);
shelf.addEventListener('scroll',limits);
new ResizeObserver(limits).observe(shelf);
function showPlayer(){
  el('player').scrollIntoView({behavior:smooth,block:'start'});
  el('listen').focus({preventScroll:true});
}
function choose(i){
  select(songs.find(s=>s.a===i),false);
  el('tracks').scrollTop=0;
  showPlayer();
}
el('jump').onchange=()=>choose(Number(el('jump').value));
el('pick').onclick=()=>{
  el('albums').scrollIntoView({behavior:smooth,block:'start'});
  el('jump').focus({preventScroll:true});
};
function render(){
  const q=normalize(el('query').value),album=discografia[albumIndex];
  visible=songs.filter(s=>(q?normalize(s.title+' '+discografia[s.a].name).includes(q):s.a===albumIndex));
  el('heading').textContent=q?'Resultados':album.name;
  el('total').textContent=visible.length+' de '+songs.length+' pistas';
  el('release').replaceChildren();
  if(!q&&album.playlist)el('release').append(link('Copiar álbum de YouTube Music','https://music.youtube.com/playlist?list='+album.playlist));
  el('albumurl').hidden=!!q||!album.spotify;
  el('albumurl').dataset.copy='https://open.spotify.com/album/'+album.spotify;
  [...el('shelf').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===albumIndex));
  const list=el('tracks');
  list.replaceChildren();
  for(const t of visible){
    const row=create('div',null,'track');
    const b=create('button');
    b.append(create('small',String(t.i+1).padStart(2,'0')),create('span',t.title));
    if(q)b.lastChild.append(create('small',discografia[t.a].name));
    if(t===current)b.append(create('b','▮▮▮'));
    b.setAttribute('aria-label',('Seleccionar ')+t.title);
    b.onclick=()=>{select(t,false,true);if(matchMedia('(max-width:740px)').matches)showPlayer()};
    row.append(b);
    if(t.youtube){
      const quick=create('button','▶','play-row');
      quick.setAttribute('aria-label','Reproducir '+t.title);
      quick.onclick=()=>select(t,true,true);
      row.append(quick);
    }
    else if(!t.youtube)row.append(create('small','Pendiente'));
    if(current===t)row.classList.add('picked');
    list.append(row);
  }
  if(!visible.length)list.append(create('p','Sin coincidencias. Prueba otro título o quita el filtro de video.'));
  const off=!visible.some(t=>t.youtube&&t!==current);
  el('prev').disabled=el('next').disabled=off;
}
function select(t,play,keep=false,changeURL=true){
  if(!t)return;
  current=t;albumIndex=t.a;
  if(!keep)el('query').value='';
  el('jump').value=albumIndex;
  const card=shelf.children[albumIndex];
  shelf.scrollTo({left:card.offsetLeft-(shelf.clientWidth-card.offsetWidth)/2,behavior:changeURL?smooth:'instant'});
  if(changeURL)history.replaceState(null,'','#pista-'+t.key);
  el('selected').textContent=t.title;
  el('position').textContent=(t.i+1)+' / '+discografia[t.a].tracks.length;
  el('listen').textContent=play?'■ Cerrar':'▶ Escuchar';
  el('listen').onclick=()=>select(t,!play,true);
  el('message').textContent='';
  const monitor=el('monitor'),details=el('details');
  monitor.replaceChildren();details.replaceChildren();
  details.append(create('small',discografia[t.a].name));
  if(t.youtube)details.append(link('Copiar YouTube','https://www.youtube.com/watch?v='+t.youtube));
  const playlist=t.playlist||discografia[t.a].playlist;
  if(playlist)details.append(link('YouTube Music ⧉','https://music.youtube.com/watch?v='+(t.releaseVideo||t.youtube)+'&list='+playlist));
  if(t.alternate)details.append(link('Otro video ⧉','https://www.youtube.com/watch?v='+t.alternate));
  if(t.spotify){
    const sp=link('Spotify ⧉','https://open.spotify.com/track/'+t.spotify);
    sp.className='sp-link';details.prepend(sp);
  }
  if(play && t.youtube){
    const frame=create('iframe');
    frame.title='YouTube · '+t.title;
    frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.src='https://www.youtube-nocookie.com/embed/'+t.youtube+'?autoplay=1&rel=0';
    monitor.append(frame);
    if(location.protocol==='file:')el('message').textContent='Si YouTube bloquea la vista local, copia el enlace de YouTube.';
  }else{
    const cover=create('img',null,'artwork');
    const a=discografia[t.a];
    cover.alt='Portada de '+(t.cover?t.title:a.name);
    const sources=[...new Set([t.cover,a.cover,a.fallback,'Images/Logo.png'].filter(Boolean))];
    cover.onerror=()=>{if(sources.length)cover.src=sources.shift();else cover.remove()};
    cover.src=sources.shift();
    const disc=create('div',null,'record');
    const launch=create('button',null,'launch');
    launch.setAttribute('aria-label','Escuchar '+t.title);
    launch.append(disc,cover);
    launch.onclick=()=>select(t,true,true);
    monitor.append(launch);
  }
  const oldScroll=el('tracks').scrollTop;
  render();
  el('tracks').scrollTop=oldScroll;
  if(play && matchMedia('(max-width:740px)').matches)el('player').scrollIntoView({block:'start',behavior:smooth});
}
function step(d){
  const queue=visible.filter(t=>t.youtube);
  const i=queue.indexOf(current);
  select(queue[(i<0?(d>0?0:queue.length-1):(i+d+queue.length)%queue.length)],!!el('monitor').querySelector('iframe'),true);
  const picked=el('tracks').querySelector('.picked');
  if(picked)el('tracks').scrollTop=picked.offsetTop-el('tracks').clientHeight/2+picked.clientHeight/2;
}
el('prev').onclick=()=>step(-1);
el('next').onclick=()=>step(1);
el('query').oninput=()=>{render();el('tracks').scrollTop=0};
el('share').onclick=async()=>{
  const url=location.href.split('#')[0]+'#pista-'+current.key;
  if(location.protocol==='file:'){
    const direct='https://www.youtube.com/watch?v='+current.youtube;
    try{await navigator.clipboard.writeText(direct);el('message').textContent='Enlace de YouTube copiado.'}
    catch{el('message').textContent=direct}
    return;
  }
  try{await navigator.clipboard.writeText(url);el('message').textContent='Enlace de la pista copiado.'}
  catch{el('message').textContent=url}
};
function loadSelection(){
  select(songs.find(t=>'#pista-'+t.key===location.hash)||songs[0],false,false,false);
}
window.addEventListener('hashchange',loadSelection);
loadSelection();
