'use strict';
const $=id=>document.getElementById(id);
const icons={
 cv:'M6 2h8l5 5v15H5V2h1 M14 2v6h5 M9 12h6 M9 16h5',
 streams:'M7 6h10q3 0 4 5l1 6q0 4-4 1l-3-3H9l-3 3q-4 3-4-1l1-6q1-5 4-5 M6 11h4 M8 9v4 M16 10h.1 M18 12h.1',
 folder:'M2 6h8l2 2h10v12H2z M2 6V4h8l2 2h8v2',
 case:'M2 7h20v14H2z M8 7V3h8v4 M2 11q10 6 20 0 M12 13v3',
 chat:'M3 3h18v14H10l-7 5z M7 8h10 M7 12h6',
 music:'M9 17V5l11-2v12 M9 17a3.4 3 0 1 1-3-3h3 M20 15a3.4 3 0 1 1-3-3h3',
 play:'M6 3l15 9-15 9z',
 ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4z M15 8v1m0 3v1m0 3v1',
 fx:'M12 2q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10',
 chart:'M3 3v18h18 M7 16v-4m5 4V8m5 8V4',
 code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 pen:'M3 21l3-8L17 2l5 5-11 11z M14 5l5 5 M6 13l5 5',
 radio:'M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 7q-5 5 0 10 M17 7q5 5 0 10 M4 4q-7 8 0 16M20 4q7 8 0 16',
 iw:'M4.6 9.3a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0 M8.4 16.4L12 8.4L15.6 16.2L19.6 8.4'
};
const maps={
 inicio:['Inicio','', [['CV','cv','cv','Alexis Pérez'],['Streams','streams','streams','AlexDom104']]],
 cv:['CV','inicio',[
  ['Portafolio','folio','folder','01 · Proyectos'],['Servicios','servicios.html','case','02 · Cotizador'],['Cómo trabajo','enfoque','fx','03 · Proceso'],['WhatsApp','https://wa.me/message/HWRBARPCG3FXI1','chat','04 · Contacto']]],
 streams:['Streams','inicio',[
  ['Canales','canales.html','streams','Directos y videos'],['Música','musica.html','music','23 lanzamientos'],['Sorteos','sorteos.html','ticket','!ticket y premios'],['Redes','redes.html','chat','Todos los enlaces']]],
 folio:['Portafolio','cv',[
  ['Identidad','identidad','pen','Branding y diseño'],['Publicidad','anuncios','case','Campañas gráficas'],['620 AM','radio','radio','Ago 2022 – Ene 2024'],['GREMOL','gremol','chart','Ene 2024 – Feb 2025'],['UHA Global','uha','folder','Jul 2025 – Abr 2026'],['IW','iw','iw','3 Ago 2026 – Presente'],['AlexDom104','marca','streams','Ene 2022 – Presente'],['Tecnología','tecnologia','code','Web y código'],['IA creativa','ia','fx','Imagen, música e IA']]]
};
const embedded={'canales.html':'Canales','musica.html':'Música','sorteos.html':'Sorteos','redes.html':'Redes','tickets.html':'Tickets','servicios.html':'Servicios'};
const streamPages=['canales.html','musica.html','sorteos.html','redes.html'];
const proSteps=[
 ['1. Portafolio','folio'],
 ['2. Servicios','servicios.html'],
 ['3. Cómo trabajo','enfoque'],
 ['4. WhatsApp ↗','https://wa.me/message/HWRBARPCG3FXI1']
];
const fallback=({'portafolio.html':'folio','ejemplos.html':'folio','streams.html':'streams','sobremi.html':'cv'})[location.pathname.split('/').pop()]||'inicio';
const canvas=$('space'),ctx=canvas.getContext('2d'),bg=document.createElement('canvas'),layer=bg.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let stacked=false, hub, liveState=null;
const bridge=document.createElement('article');
bridge.id='cv-bridge';
bridge.setAttribute('aria-labelledby','cv-name');
bridge.innerHTML=profileContent();
$('world').insertBefore(bridge,$('stars'));
const sceneNext=document.createElement('button');
sceneNext.id='scene-next';
sceneNext.type='button';
sceneNext.hidden=true;
$('world').append(sceneNext);
const fxLayer=document.createElement('div');
fxLayer.id='orb-fx-layer';
fxLayer.setAttribute('aria-hidden','true');
document.body.append(fxLayer);
$('print-profile').onclick=()=>window.print();
let printSections=[];
window.addEventListener('beforeprint',()=>{
 if(scene!=='cv'||$('viewer').open)return;
 printSections=[...bridge.querySelectorAll('details:not([open])')];
 for(const item of printSections)item.open=true;
});
window.addEventListener('afterprint',()=>{
 for(const item of printSections)item.open=false;
 printSections=[];
});
bridge.addEventListener('toggle',e=>{
 if(printSections.length)return;
 if(scene!=='cv'||!e.target.matches('details'))return;
 layout();
 const row=e.target.querySelector('summary');
 if(e.target.open && (row.getBoundingClientRect().top<0||row.getBoundingClientRect().bottom>innerHeight*.55)){
  row.scrollIntoView({block:'start',behavior:paused?'instant':'smooth'});
 }
},true);
let paused=reduced.matches, scene,buttons=[],width,height,points=[],dust=[],last=0,clock=0,frame,mouse=[0,0],smoothMouse=[0,0],focusKey='',warpBoost=0,beamReveal=1,ascentTimer=0;
function clearFxLayer(){
 clearTimeout(ascentTimer);ascentTimer=0;
 fxLayer.replaceChildren();
 $('stars').classList.remove('dimmed-for-flight');
 bridge.classList.remove('dimmed-for-flight');
 buttons.forEach(b=>b.classList.remove('orb-hidden-flight'));
}
function spawnGhost(btn,rect,targetX,targetY,duration=300){
 if(paused||reduced.matches||!rect||!rect.width)return;
 const g=btn.cloneNode(true);
 g.removeAttribute('id');
 g.querySelectorAll('.orb-gl').forEach(c=>c.remove());
 g.className=btn.className+' orb-ghost';
 const cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
 g.style.cssText='--x:'+cx+'px;--y:'+cy+'px;--d:'+rect.width+'px;left:'+cx+'px;top:'+cy+'px;width:'+rect.width+'px;height:'+rect.height+'px;';
 fxLayer.append(g);
 const dx=targetX!==undefined?(targetX-cx)*0.42:0;
 const dy=targetY!==undefined?(targetY-cy)*0.42:18;
 const anim=g.animate([
  {opacity:.95,transform:'translate(0,0) scale(1)'},
  {opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale(.62)'}
 ],{duration,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
 anim.onfinish=()=>g.remove();
}
function animateLeafReturn(returningKey){
 if(paused||reduced.matches||!returningKey)return;
 const targetBtn=buttons.find(n=>n.dataset.key===returningKey);
 if(!targetBtn)return;
 const r=targetBtn.getBoundingClientRect();
 if(!r.width)return;
 const tx=r.left+r.width/2,ty=r.top+r.height/2;
 const topX=window.innerWidth/2,topY=Math.min(132,Math.max(88,window.innerHeight*.14));
 const topScale=Math.min(1.38,Math.max(1.06,144/r.width));
 targetBtn.animate([
  {opacity:.95,transform:'translate('+(topX-tx)+'px,'+(topY-ty)+'px) scale('+topScale+')',zIndex:5},
  {opacity:1,transform:'none',zIndex:2}
 ],{duration:460,easing:'cubic-bezier(.22,1,.36,1)'});
 buttons.forEach(b=>{
  if(b===targetBtn)return;
  b.animate([{opacity:.32,scale:.93},{opacity:1,scale:1}],{duration:320,easing:'ease-out'});
 });
}
function launchLeafToViewer(id,isTopic){
 const targetBtn=buttons.find(n=>n.dataset.key===id);
 if(paused||reduced.matches||$('viewer').open||!targetBtn){
  openViewer(id,isTopic);
  return;
 }
 const r=targetBtn.getBoundingClientRect();
 if(!r.width||r.bottom<0||r.top>window.innerHeight){
  openViewer(id,isTopic);
  return;
 }
 clearFxLayer();
 const ox=r.left+r.width/2,oy=r.top+r.height/2,od=r.width;
 const tx=window.innerWidth/2;
 const ty=Math.min(134,Math.max(92,window.innerHeight*.145));
 const td=Math.min(160,Math.max(118,window.innerWidth*.135));
 const endScale=td/od;
 const clone=targetBtn.cloneNode(true);
 clone.removeAttribute('id');
 clone.querySelectorAll('.orb-gl').forEach(c=>c.remove());
 clone.className=targetBtn.className+' orb-flying';
 clone.style.cssText='--x:'+ox+'px;--y:'+oy+'px;--d:'+od+'px;left:'+ox+'px;top:'+oy+'px;width:'+od+'px;height:'+od+'px;';
 fxLayer.append(clone);
 targetBtn.classList.add('orb-hidden-flight');
 $('stars').classList.add('dimmed-for-flight');
 if(!bridge.hidden)bridge.classList.add('dimmed-for-flight');
 warpBoost=.95;
 const dx=tx-ox,dy=ty-oy;
 const midX=dx*.48,midY=dy*.62-22;
 clone.animate([
  {transform:'translate(0,0) scale(1)',filter:'brightness(1)',opacity:1,offset:0},
  {transform:'translate('+midX+'px,'+midY+'px) scale('+(1+(endScale-1)*.65)*1.05+')',filter:'brightness(1.24)',opacity:1,offset:.58},
  {transform:'translate('+dx+'px,'+dy+'px) scale('+endScale+')',filter:'brightness(1.12)',opacity:.96,offset:1}
 ],{duration:310,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
 ascentTimer=setTimeout(()=>{
  ascentTimer=0;
  openViewer(id,isTopic);
  clearFxLayer();
 },275);
}
function go(key){location.hash=key}
function route(){
 clearFxLayer();
 if($('detail')?.open)$('detail').close();
 const fragment=location.hash.slice(1);
 const id=['curriculum','sobremi.html','perfil'].includes(fragment)?'cv':fragment==='canales'?'canales.html':fragment||fallback;
 const topic=Object.hasOwn(topics,id);
 const tool=Object.hasOwn(embedded,id);
 const key=topic?(id==='enfoque'?'cv':'folio'):tool?(id==='servicios.html'?'cv':'streams'):Object.hasOwn(maps,id)?id:id==='canales'?'streams':fallback;
 const closingViewer=!topic&&!tool&&$('viewer').open;
 if(closingViewer){$('viewer').close();$('inside').replaceChildren()}
 const sceneChanged=key!==scene;
 if(sceneChanged)makeMap(key);
 if(topic||tool){
  if(sceneChanged)openViewer(id,topic);
  else launchLeafToViewer(id,topic);
 }else{
  if(closingViewer&&!sceneChanged&&focusKey)animateLeafReturn(focusKey);
  if(focusKey){buttons.find(n=>n.dataset.key===focusKey)?.focus({preventScroll:true});focusKey=''}
 }
}
function auraSvg(){
 return '<svg class="orb-aura" aria-hidden="true" viewBox="0 0 120 120">'+
  '<path class="ghost" d="M60,8 C91,8 112,29 112,60 C112,91 91,112 60,112 C29,112 8,91 8,60 C8,29 29,8 60,8 Z"/>'+
  '<path d="M60,12 C86,10 110,33 108,60 C106,88 85,110 60,108 C32,110 10,87 12,60 C10,34 34,14 60,12 Z"/>'+
  '</svg>';
}
function node([title,key,icon,sub],type,rose){
 const external=key.startsWith('https:');
 const n=document.createElement(external?'a':'button');
 if(external){n.href=key;n.target='_blank';n.rel='noopener'}
 else n.onclick=()=>go(key);
 n.dataset.key=key;n.className='node '+type+(rose?' rose':'');
 if(type==='core')n.setAttribute('aria-label','Volver a '+maps[key][0]);
 const needsAura=type==='primary'||type==='core';
 n.innerHTML=(needsAura?auraSvg():'')+(icon?'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[icon]+'"/></svg>':'')+'<strong>'+title+'</strong>'+(sub?'<small>'+sub+'</small>':'');
 $('stars').append(n);buttons.push(n);
 if(needsAura && typeof OrbFX!=='undefined' && !reduced.matches){
  OrbFX.attach(n,!!rose);
 }
}
function applyLiveBadge(){
 if(!liveState?.live)return;
 const target=buttons.find(n=>(scene==='inicio'&&n.dataset.key==='streams')||(scene==='streams'&&n.classList.contains('core')));
 if(!target||target.querySelector('.live-pill'))return;
 const pill=document.createElement('span');
 pill.className='live-pill';
 pill.innerHTML='<i aria-hidden="true"></i>En vivo';
 target.append(pill);
 if(scene==='streams'){
  const extra=[liveState.game,liveState.title].filter(Boolean).join(' · ');
  $('hint').textContent=extra?'En directo ahora en Twitch · '+extra:'En directo ahora en Twitch';
 }
}
function makeMap(key){
 const prevScene=scene;
 const [title,parent,branches]=maps[key];
 const prevSnapshots=buttons.map(btn=>({btn,key:btn.dataset.key,rect:btn.getBoundingClientRect()}));
 const goingDeeper=Boolean(prevScene && parent===prevScene);
 const goingBack=Boolean(prevScene && maps[prevScene]?.[1]===key);
 const clickedSnap=goingDeeper
  ? prevSnapshots.find(s=>s.key===key)
  : (goingBack ? prevSnapshots[0] : null);
 if(!paused&&!reduced.matches&&prevSnapshots.length){
  const anchorX=clickedSnap?clickedSnap.rect.left+clickedSnap.rect.width/2:width/2;
  const anchorY=clickedSnap?clickedSnap.rect.top+clickedSnap.rect.height/2:height/2;
  prevSnapshots.forEach((snap,idx)=>{
   if(goingDeeper && snap===clickedSnap)return;
   if(goingBack && idx===0)return;
   spawnGhost(snap.btn,snap.rect,goingBack?anchorX:undefined,goingBack?anchorY:undefined,goingBack?270:320);
  });
 }
 if(typeof OrbFX!=='undefined')OrbFX.clear();
 $('world').dataset.scene=key;
 bridge.hidden=key!=='cv';
 if(key!=='cv')bridge.querySelectorAll('details[open]').forEach(item=>item.open=false);
 window.scrollTo(0,0);
 $('identity').replaceChildren();
 if(key!=='folio'){
  const logo=document.createElement('img');
  logo.alt='AlexDom104';logo.src=key==='streams'?'Images/Logo.png':'Images/AlexDom104.png';
  $('identity').append(logo);
 }
 scene=key;buttons=[];$('stars').replaceChildren();
 document.title=(key==='inicio'?'Alexis Pérez':title)+' · AlexDom104';
 $('heading').textContent=key==='inicio'?'Elige CV o Streams':title;
 $('hint').textContent=key==='inicio'?'Elige un orbe para explorar':key==='cv'?'Recorrido profesional: 01 Portafolio · 02 Servicios · 03 Cómo trabajo · 04 WhatsApp':key==='folio'?'Paso 1 de 4 · Elige un caso o continúa a Servicios':'Directos, discografía, sorteos y comunidad';
 $('back').hidden=!parent;$('back').onclick=()=>go(parent);
 if(key==='folio'){
  sceneNext.hidden=false;
  sceneNext.textContent='Paso 2 · Servicios →';
  sceneNext.onclick=()=>go('servicios.html');
 }else{
  sceneNext.hidden=true;
 }
 if(parent)node([title,parent,null,'← '+maps[parent][0]],'core',key==='streams');
 branches.forEach((b,i)=>node(b,parent?'leaf':'primary',key==='streams'||(!parent&&i===1)||(key==='folio'&&i>5)));
 warpBoost=paused?0:1;
 beamReveal=(paused||reduced.matches||!prevScene)?1:0;
 layout();
 applyLiveBadge();
 if(!paused&&!reduced.matches){
  const corePt=points[0]||[width/2,height*.18,80];
  if(goingDeeper && clickedSnap && clickedSnap.rect.width){
   // El orbe seleccionado asciende de forma continua desde su posición y tamaño exactos hasta la cima.
   const ox=clickedSnap.rect.left+clickedSnap.rect.width/2;
   const oy=clickedSnap.rect.top+clickedSnap.rect.height/2;
   const od=clickedSnap.rect.width;
   const [cx,cy,cr]=corePt;
   const startScale=Math.max(.35,Math.min(2.6,od/(cr*2)));
   const dx=ox-cx,dy=oy-cy;
   buttons[0].animate([
    {opacity:1,transform:'translate('+dx+'px,'+dy+'px) scale('+startScale+')',filter:'brightness(1.18)',zIndex:5,offset:0},
    {opacity:1,transform:'translate('+(dx*.34)+'px,'+(dy*.24-18)+'px) scale('+(startScale+(1-startScale)*.68)*1.04+')',filter:'brightness(1.14)',zIndex:5,offset:.56},
    {opacity:1,transform:'none',filter:'brightness(1)',zIndex:2,offset:1}
   ],{duration:620,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
   if(key==='cv'){
    bridge.animate([
     {opacity:0,transform:'translateY(-26px) scale(.96)'},
     {opacity:1,transform:'none'}
    ],{duration:460,delay:170,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
   }
   buttons.slice(1).forEach((n,idx)=>{
    const [x,y]=points[idx+1];
    const startX=(cx-x)*.64,startY=(cy-y)*.64;
    n.animate([
     {opacity:0,scale:.36,transform:'translate('+startX+'px,'+startY+'px)'},
     {opacity:1,scale:1,transform:'none'}
    ],{duration:540,delay:180+idx*42,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'});
   });
  }else if(goingBack && clickedSnap && clickedSnap.rect.width){
   // Al volver atrás, el orbe que estaba arriba desciende coherentemente a su lugar en el nivel padre.
   const ox=clickedSnap.rect.left+clickedSnap.rect.width/2;
   const oy=clickedSnap.rect.top+clickedSnap.rect.height/2;
   const od=clickedSnap.rect.width;
   const retIdx=buttons.findIndex(n=>n.dataset.key===prevScene);
   if(key==='cv'){
    bridge.animate([
     {opacity:0,transform:'translateY(16px) scale(.97)'},
     {opacity:1,transform:'none'}
    ],{duration:400,delay:90,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
   }
   buttons.forEach((n,i)=>{
    const [x,y,r]=points[i];
    if(i===retIdx){
     const startScale=Math.max(.4,Math.min(2.4,od/(r*2)));
     n.animate([
      {opacity:1,transform:'translate('+(ox-x)+'px,'+(oy-y)+'px) scale('+startScale+')',zIndex:5},
      {opacity:1,transform:'none',zIndex:2}
     ],{duration:560,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
    }else{
     n.animate([
      {opacity:0,scale:.72,transform:'translateY(-16px)'},
      {opacity:1,scale:1,transform:'none'}
     ],{duration:440,delay:80+i*32,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'});
    }
   });
  }else{
   buttons.forEach((n,i)=>{
    n.animate([{opacity:0,scale:.62},{opacity:1,scale:1}],{duration:480,delay:i*44,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'});
   });
  }
 }
}
// Keep the four branches below the actual height of the expanded profile.
function profileLayout(){
 const vh=window.innerHeight;
 stacked=width<500;
 const top=Math.min(96,Math.max(64,vh*.09));
 const core=Math.min(154,Math.max(82,vh*.147),width*.26);
 const leaf=Math.min(146,Math.max(92,vh*.159),width*(stacked ? .25 : .19));
 const panelTop=top+core+Math.min(36,vh*.034);
 bridge.style.top=panelTop+'px';
 hub={x:width/2,w:bridge.offsetWidth,h:bridge.offsetHeight};
 hub.y=panelTop+hub.h;
 const gap=Math.max(29,vh*.045);
 const branchHeight=stacked?leaf*2+22:leaf+24;
 const footer=vh<900?25:65;
 height=Math.ceil(Math.max(vh,hub.y+gap+branchHeight+footer));
 $('world').style.height=height+'px';
 const branchTop=hub.y+gap+(height-hub.y-gap-branchHeight-footer)*.48;
 const spread=Math.min(width*.8,hub.w*1.2,leaf*6.4);
 return buttons.map((n,i)=>{
  if(!i)return [width/2,top+core/2,core/2];
  const slot=(i-1)/3-.5;
  const x=width/2+(stacked?(i%2?-1:1)*width*.247:slot*spread);
  const y=branchTop+leaf/2+(stacked?Math.floor((i-1)/2)*(leaf+22):Math.abs(slot)<.25?24:0);
  return [x,y,leaf/2];
 });
}
function layout(){
 const world=$('world');
 if(!world.clientWidth||!window.innerHeight)return;
 width=world.clientWidth;
 hub=null;
 if(scene==='cv'){
  points=profileLayout();
  if(width!==world.clientWidth){width=world.clientWidth;points=profileLayout()}
  canvas.style.height=height+'px';
 }else{
  world.style.height=canvas.style.height='';
  height=world.clientHeight;
  points=orbLayout();
 }
 points.forEach((point,i)=>{
  const n=buttons[i],[x,y,r]=point;
  n.style.cssText='--x:'+x+'px;--y:'+y+'px;--d:'+(r*2)+'px';
  point[3]=n.classList.contains('rose')?'239,80,133':'112,221,216';
 });
 if(typeof OrbFX!=='undefined')OrbFX.resize();
 const scale=Math.min(devicePixelRatio||1,2,4096/height);
 for(const c of [bg,canvas]){c.width=width*scale;c.height=height*scale;c.getContext('2d').setTransform(scale,0,0,scale,0,0)}
 backdrop();draw();
}
function orbLayout(){
 const portrait=width<height*.95,compact=height<500,mid=height*(compact ? .56 : .514);
 const available=height-(compact?76:height<700?120:165);
 const count=buttons.length-1;
 stacked=width<count*116 && height>width*.79;
 return buttons.map((n,i)=>{
  let x=width/2,y=mid,d;
  if(!maps[scene][1]){
   d=portrait?Math.min(width*.56,available*.38,295):Math.min(width*.255,available*.64,340);
   const offset=(i?1:-1)*(portrait?Math.min(available*.255,d*.77):Math.min(width*.215,d*.91));
   if(portrait)y+=offset;else x+=offset;
  }else{
   // Espacio adicional en Streams para que el avatar superior respire con claridad sobre el orbe central.
   const streamsScene=scene==='streams';
   const top=compact?Math.max(30,height*.105):(streamsScene?Math.min(Math.max(height*.155,112),142):Math.min(height*.115,102));
   const floor=height-(compact?16:height*.112);
   const room=floor-top,rows=stacked?Math.ceil(count/2):1;
   const parent=Math.min(streamsScene?190:202,width*.32,room*(stacked?Math.min(.24,1/(rows+1.45)):.32));
   const leaf=stacked?Math.min(134,width*.30,(room-parent)/(rows+.45)*.88):Math.min(162,width/(count*1.18),room*.29);
   if(!i){d=parent;y=top+parent*.53}
   else{
    d=leaf;
    if(stacked){
     const row=Math.floor((i-1)/2);
     const soloLast=(count%2===1)&&(i===count);
     const band=(room-parent-leaf*.24)/rows;
     x+=soloLast?0:((i-1)%2?1:-1)*Math.min(width*.255,183);
     y=top+parent+leaf*.24+band*(row+.5);
    }else{
     const frac=(i-1)/(count-1)-.5;
     x+=frac*Math.min(width-leaf*1.55,width*.84,leaf*(count-1)*1.62);
     y=top+room*(.802-.197*Math.pow(frac*2,2));
    }
   }
  }
  return [x,y,d/2];
 });
}
function backdrop(){
 let seed=7351;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 layer.fillStyle=scene==='streams'?'#070713':'#050913';layer.fillRect(0,0,width,height);
 function mist(x,y,r,color,power){
  const g=layer.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'rgba('+color+','+power+')');g.addColorStop(1,'rgba('+color+',0)');
  layer.fillStyle=g;layer.fillRect(x-r,y-r,r*2,r*2);
 }
 mist(width*.48,height*.49,width*.72,scene==='streams'?'62,16,58':'10,49,91',scene==='streams'?.38:.44);
 if(scene==='streams')mist(width*.78,height*.24,width*.42,'112,221,216',.11);
 for(const [x,y,r,color] of points){
  mist(x,y,r*2.8,color,.14);
  for(let i=0;i<64;i++){
   const a=rand()*Math.PI*2,rr=(.9+rand()*1.4)*r;
   mist(x+Math.cos(a)*rr,y+Math.sin(a)*rr,r*(.25+rand()*.7),color,.026*rand());
  }
 }
 dust=[];
 for(let i=0;i<width*height/490;i++){
  const x=rand()*width,y=rand()*height,sz=.21+rand()**4*1.15;
  layer.fillStyle='rgba(206,234,255,'+(.1+rand()*.53)+')';layer.beginPath();layer.arc(x,y,sz,0,7);layer.fill();
  if(i%15===0)dust.push([x,y,rand()*6,sz,i%3===0]);
 }
}
function drawPerspectiveGrid(){
 // Rejilla espacial curva con paralaje sutil (inspirada en el túnel espacial de @sumit011, MIT).
 const cx=width*.5+smoothMouse[0]*34,cy=height*(scene==='streams'?.34:.48)+smoothMouse[1]*24;
 const accent=scene==='streams'?'239,80,133':'112,221,216';
 ctx.save();
 ctx.strokeStyle='rgba('+accent+','+(scene==='streams'?.075:.05)+')';
 ctx.lineWidth=.8;
 const rings=5;
 const drift=(clock*.18+warpBoost*.6)%1;
 for(let i=0;i<rings;i++){
  const p=(i+drift)/rings;
  const rx=width*(.16+p*p*.74),ry=height*(.12+p*p*.64);
  ctx.globalAlpha=(1-Math.abs(p-.55))*0.75;
  ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);ctx.stroke();
 }
 ctx.globalAlpha=.45;
 for(let a=0;a<12;a++){
  const ang=a*(Math.PI/6)+clock*.015;
  ctx.beginPath();
  ctx.moveTo(cx+Math.cos(ang)*55,cy+Math.sin(ang)*40);
  ctx.lineTo(cx+Math.cos(ang)*width*.85,cy+Math.sin(ang)*height*.85);
  ctx.stroke();
 }
 ctx.restore();
}
function drawPartialBezier(x0,y0,ax,ay,bx,by,x1,y1,p){
 if(p<=.002)return null;
 if(p>=.998){
  ctx.beginPath();ctx.moveTo(x0,y0);ctx.bezierCurveTo(ax,ay,bx,by,x1,y1);ctx.stroke();
  return [x1,y1];
 }
 const lerp=(a,b)=>a+(b-a)*p;
 const x01=lerp(x0,ax),y01=lerp(y0,ay);
 const x12=lerp(ax,bx),y12=lerp(ay,by);
 const x23=lerp(bx,x1),y23=lerp(by,y1);
 const x012=lerp(x01,x12),y012=lerp(y01,y12);
 const x123=lerp(x12,x23),y123=lerp(y12,y23);
 const px=lerp(x012,x123),py=lerp(y012,y123);
 ctx.beginPath();ctx.moveTo(x0,y0);ctx.bezierCurveTo(x01,y01,x012,y012,px,py);ctx.stroke();
 return [px,py];
}
function draw(){
 if(!bg.width||!bg.height)return;
 smoothMouse[0]+=(mouse[0]-smoothMouse[0])*.08;
 smoothMouse[1]+=(mouse[1]-smoothMouse[1])*.08;
 warpBoost*=0.91;
 ctx.drawImage(bg,0,0,width,height);
 if(scene!=='cv')drawPerspectiveGrid();
 for(const [x,y,phase,r,tinted] of dust){
  const px=x+smoothMouse[0]*(phase*4.2+warpBoost*12),py=y+smoothMouse[1]*(phase*4.2+warpBoost*12);
  ctx.fillStyle=tinted&&scene==='streams'?'rgba(255,168,205,'+(.42+.38*Math.sin(clock*1.5+phase))+')':'rgba(226,247,255,'+(.45+.4*Math.sin(clock*1.35+phase))+')';
  ctx.beginPath();ctx.arc(px,py,r*(1.55+warpBoost*.45),0,7);ctx.fill();
 }
 const home=scene==='inicio';
 const beat=(window.AlexDomBeat?.playing && !paused)?window.AlexDomBeat:null;
 const bKick=beat?(beat.kick||0):0;
 const revealEased=1-Math.pow(1-Math.min(1,beamReveal),3);
 if(hub){
  const spineEnd=points[0][1]+(hub.y-hub.h+1-points[0][1])*Math.min(1,revealEased*1.4);
  ctx.strokeStyle='rgba(112,221,216,.68)';ctx.lineWidth=1.35;
  ctx.beginPath();ctx.moveTo(hub.x,points[0][1]);ctx.lineTo(hub.x,spineEnd);ctx.stroke();
 }
 points.forEach(([x,y,r,c],i)=>{
  if(i){
   const slot=(i-1)/(points.length-2)-.5;
   const x0=hub?hub.x+(stacked?0:slot*hub.w*.81):points[0][0];
   const y0=hub?hub.y:points[0][1],dx=x-x0,dy=y-y0;
   const grad=ctx.createLinearGradient(x0,y0,x,y);
   grad.addColorStop(0,'rgba('+points[0][3]+',.85)');grad.addColorStop(1,'rgba('+c+',.8)');
   const segP=home?revealEased:Math.max(0,Math.min(1,(beamReveal-.16-(i-1)*.032)/.52));
   const easedP=1-Math.pow(1-segP,3);
   for(let j=0;j<(home?7:1);j++){
    const spread=home?(j-3)*.079:.11*(i%2?1:-1);
    const ax=home?x0+dx*.4-dy*spread:x0,ay=home?y0+dy*.4+dx*spread:y0+dy*(stacked ? .89 : .52);
    const bx=home?x0+dx*.6+dy*spread:(stacked?x0:x),by=home?y0+dy*.6-dx*spread:(stacked?y:y0+dy*.38);
    ctx.lineWidth=home ? .9 : 1.45;ctx.strokeStyle=grad;ctx.globalAlpha=home ? .55 : .74;
    const tip=drawPartialBezier(x0,y0,ax,ay,bx,by,x,y,easedP);
    ctx.globalAlpha=1;
    if(tip && easedP<.998){
     ctx.fillStyle='#fff';ctx.shadowColor='rgb('+c+')';ctx.shadowBlur=12;
     ctx.beginPath();ctx.arc(tip[0],tip[1],home?2:3,0,7);ctx.fill();ctx.shadowBlur=0;
    }else if(easedP>=.998){
     const t=(clock*.145+i*.323+j*.121)%1,u=1-t;
     const bez=(a,b,h,d)=>u**3*a+3*u*u*t*b+3*t*t*u*h+t**3*d;
     ctx.fillStyle='#fff';ctx.shadowColor='rgb('+c+')';ctx.shadowBlur=10+bKick*8;ctx.beginPath();ctx.arc(bez(x0,ax,bx,x),bez(y0,ay,by,y),(home?1.7:2.5)+bKick*1.15,0,7);ctx.fill();ctx.shadowBlur=0;
    }
   }
  }
  if(home||!i){
   ctx.save();ctx.translate(x,y);
   const ringAlpha=i===0&&!home?Math.min(1,revealEased*1.25):1;
   ctx.globalAlpha=ringAlpha;
   if(bKick>.03){
    ctx.beginPath();
    ctx.arc(0,0,r*(1.04+(1-bKick)*.26),0,7);
    ctx.lineWidth=1.4;
    ctx.strokeStyle='rgba('+c+','+(bKick*.34)+')';
    ctx.stroke();
   }
   for(let j=0;j<(home?4:2);j++){
    const tilt=(i?1:-1)*(.35+j*.07)+smoothMouse[1]*.08;
    const rx=r*(1.42+j*.1+bKick*.068),ry=r*(.52+j*.12+bKick*.055);
    ctx.beginPath();ctx.ellipse(0,0,rx,ry,tilt,0,7);ctx.lineWidth=.95+bKick*.4;
    ctx.strokeStyle='rgba('+c+','+Math.min(.88,.42-j*.08+bKick*.24)+')';ctx.stroke();
    ctx.save();ctx.rotate(tilt);
    for(let k=0;k<3;k++){
     const a=clock*(.26+j*.06)*(i?1:-1)+j*1.67+k*2.1;
     ctx.beginPath();ctx.arc(rx*Math.cos(a),ry*Math.sin(a),(k===0?3.9:1.6)+bKick*(k===0?1.1:.45),0,7);
     ctx.shadowColor='rgb('+c+')';ctx.shadowBlur=11+bKick*8;ctx.fillStyle=k?'rgb('+c+')':'#fff';ctx.fill();
    }
    ctx.restore();
   }
   ctx.restore();
  }
 });
 if(typeof OrbFX!=='undefined')OrbFX.step(clock,smoothMouse);
}
function loop(now){
 if(now-last>28){
  const dt=Math.min(now-last,80)/1000;
  clock+=dt;
  if(beamReveal<1)beamReveal=Math.min(1,beamReveal+dt*1.32);
  last=now;
  draw();
 }
 frame=requestAnimationFrame(loop);
}
function sync(){
 cancelAnimationFrame(frame);document.body.classList.toggle('paused',paused);
 $('motion').textContent=paused?'▷':'Ⅱ';
 $('motion').title=paused?'Activar movimiento':'Pausar movimiento';
 $('motion').setAttribute('aria-label',$('motion').title);
 if(!paused&&!$('viewer').open&&!document.hidden)frame=requestAnimationFrame(loop);
}
$('motion').onclick=()=>{paused=!paused;sync()};
window.addEventListener('pointermove',e=>{mouse=[e.clientX/width-.5,e.clientY/height-.5]});
reduced.onchange=()=>{paused=reduced.matches;sync()};
document.addEventListener('visibilitychange',sync);
window.addEventListener('resize',layout);
window.addEventListener('hashchange',route);

function updateViewerChrome(id,isTopic){
 const v=$('viewer'),tabs=$('rail-tabs'),action=$('rail-action'),closeBtn=$('close');
 const isStream=!isTopic && (streamPages.includes(id)||id==='tickets.html');
 v.dataset.mode=isStream?'streams':'pro';
 if(closeBtn){
  closeBtn.textContent=isStream?'← Streams':scene==='folio'?'← Portafolio':'← CV';
 }
 if(tabs){
  tabs.hidden=false;
  tabs.replaceChildren();
  if(isStream){
   tabs.setAttribute('aria-label','Secciones de Streams');
   for(const page of streamPages){
    const btn=document.createElement('button');
    btn.type='button';
    btn.textContent=embedded[page];
    if(page===id)btn.setAttribute('aria-current','page');
    btn.onclick=()=>go(page);
    tabs.append(btn);
   }
  }else{
   tabs.setAttribute('aria-label','Recorrido profesional');
   const activeStep=(isTopic && id!=='enfoque')?'folio':id;
   for(const [label,dest] of proSteps){
    if(dest.startsWith('https:')){
     const a=document.createElement('a');
     a.className='rail-tab-link';
     a.href=dest;a.target='_blank';a.rel='noopener';
     a.textContent=label;
     tabs.append(a);
    }else{
     const btn=document.createElement('button');
     btn.type='button';
     btn.textContent=label;
     if(dest===activeStep)btn.setAttribute('aria-current','page');
     btn.onclick=()=>go(dest);
     tabs.append(btn);
    }
   }
  }
 }
 if(action){
  if(isStream){
   action.href='https://twitch.tv/alexdom104';
   action.target='_blank';
   action.rel='noopener';
   action.textContent='Twitch ↗';
  }else{
   action.href='mailto:alexis_enrique97@outlook.com';
   action.removeAttribute('target');
   action.removeAttribute('rel');
   action.textContent='Correo ↗';
  }
 }
}
function openViewer(id,isTopic){
 const v=$('viewer'),box=$('inside');
 focusKey=id;
 $('caption').textContent=isTopic?topics[id].name:embedded[id];
 updateViewerChrome(id,isTopic);
 document.body.dataset.viewerPage=id;
 $('world').inert=true;
 if(!v.open)v.show();
 sync();
 box.onclick=null;
 if(!isTopic){
  const frame=document.createElement('iframe');
  frame.title=embedded[id];frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write';
  frame.src=id+(location.hash==='#canales'?'#canales':'#desde-mapa');
  box.replaceChildren(frame);
  return;
 }
 openProject(id,box);
}
$('close').onclick=()=>go(scene);
$('viewer').oncancel=e=>{e.preventDefault();go(scene)};
$('viewer').onclose=()=>{
 $('world').inert=false;
 delete document.body.dataset.viewerPage;
 sync();
};
window.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if($('detail')?.open)return;
 if($('viewer').open){go(scene);return}
 if(scene!=='inicio')go(maps[scene][1]);
});
window.addEventListener('message',event=>{
 const frame=$('inside').querySelector('iframe');
 if(!frame||event.source!==frame.contentWindow)return;
 if(event.origin!==location.origin && !(location.protocol==='file:'&&event.origin==='null'))return;
 if(event.data?.type==='map-close')go(scene);
 if(event.data?.type!=='map-route')return;
 const dest=event.data.page;
 const routes=new Map([['index.html','inicio'],['streams.html','streams'],['portafolio.html','folio'],['index.html#folio','folio'],['index.html#cv','cv'],['index.html#curriculum','cv'],['index.html#enfoque','enfoque'],['sobremi.html','cv'],['ejemplos.html','folio'],['analisis.html','enfoque']]);
 if(routes.has(dest))go(routes.get(dest));
 else if(Object.hasOwn(embedded,dest))go(dest);
});
if(typeof fetchAlexDomLiveStatus==='function'){
 fetchAlexDomLiveStatus().then(state=>{liveState=state;applyLiveBadge()}).catch(()=>{});
}
route();sync();
