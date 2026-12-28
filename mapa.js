'use strict';
const $=id=>document.getElementById(id);
const cvURL='https://drive.google.com/file/d/1CyQgz-2SyP6HU8hYYtj44xph7-LcJPaK/view?usp=sharing';
const pdfURL='https://drive.google.com/file/d/1lLzAKo7oKqGbmy-_90HTzuO5fUIDKvK6/view?usp=drive_link';
const topics={
 identidad:['Identidad visual',10,13,'Logotipos, papelería y aplicaciones de marca para Planeta Marketiniano, la Red Mundial de Jóvenes Políticos y negocios locales.', ['Planeta Marketiniano','Papelería y materiales','Red Mundial de Jóvenes Políticos','Logotipos'],[['Planeta Marketiniano','https://www.instagram.com/planeta.marketiniano/']]],
 anuncios:['Diseño publicitario',14,15,'Piezas de promoción, campañas de temporada y materiales para servicios, negocios y eventos.', ['Promociones y fechas especiales','Flyers y anuncios']],
 radio:['620 AM Sin Reservas',16,17,'Dirigí la cobertura digital de noticias de última hora y adapté las piezas a redes sociales. También participé en la producción de radio en vivo.', ['Identidad de la emisora','Clima y noticias']],
 gremol:['Grupo GREMOL',18,21,'Gestioné tres marcas editoriales. Entre noviembre de 2024 y febrero de 2025, 2,016 piezas dieron lugar a 7,992 publicaciones. Instagram pasó de 1,723 a 2,661 seguidores sin publicidad pagada.', ['Portadas de Revista Guinda','Contenido para redes','Producción y distribución','Crecimiento orgánico']],
 uha:['UHA Global',22,25,'Integré Facebook Lead Ads con Google Sheets y Bitrix24 mediante Apps Script. De noviembre de 2025 a febrero de 2026 se registraron 2,545 prospectos en el CRM.', ['Programas de formación','Videos y creatividades','Rendimiento mensual','Campañas y redes'],[['Video 1','https://youtube.com/shorts/WXxJqaAoyrs'],['Video 2','https://youtube.com/shorts/3lC_sS5XgTM']]],
 marca:['AlexDom104',26,27,'Identidad de mi canal, clips verticales, anuncios de sorteos y pantallas para las transmisiones.', ['Clips y redes sociales','Escenas para directos'],[['YouTube Short','https://youtube.com/shorts/GP2XiytRVd0'],['TikTok','https://www.tiktok.com/@alexdom104/video/7581363946049850635']]],
 tecnologia:['Código y producción',28,29,'Desarrollé un panel de telemarketing para UHA con Bitrix24 y Apps Script. También trabajé en un mod en C# y configuré OBS para emitir en cinco plataformas con formatos horizontal y vertical.', ['Web, CRM y automatización','C#, OBS y Filmora'],[['Editor web','medidor.html'],['Sorteos','sorteos.html']]],
 ia:['IA creativa',30,31,'Experimentos de producción visual con Stable Diffusion y Gemini, música con Suno y apoyo editorial con Claude.', ['Generación de imágenes','Música y asistencia editorial'],[['Discografía','musica.html']]],
 enfoque:['Cómo trabajo',32,34,'Mi forma de colaborar, los perfiles profesionales que combino y el tipo de proyectos en los que me interesa participar.', ['Formas de colaboración','Funciones profesionales','Sobre mi trabajo'],[['Contacto','https://wa.me/message/HWRBARPCG3FXI1']]]
};
const icons={
 cv:'M6 2h8l5 5v15H5V2h1 M14 2v6h5 M9 12h6 M9 16h5',
 streams:'M7 6h10q3 0 4 5l1 6q0 4-4 1l-3-3H9l-3 3q-4 3-4-1l1-6q1-5 4-5 M6 11h4 M8 9v4 M16 10h.1 M18 12h.1',
 folder:'M2 6h8l2 2h10v12H2z M2 6V4h8l2 2h8v2',
 person:'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 1 0 0 9 M4 21q0-7 8-7t8 7',
 case:'M2 7h20v14H2z M8 7V3h8v4 M2 11q10 6 20 0 M12 13v3',
 chat:'M3 3h18v14H10l-7 5z M7 8h10 M7 12h6',
 music:'M9 17V5l11-2v12 M9 17a3.4 3 0 1 1-3-3h3 M20 15a3.4 3 0 1 1-3-3h3',
 play:'M6 3l15 9-15 9z',
 ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4z M15 8v1m0 3v1m0 3v1',
 fx:'M12 2q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10',
 chart:'M3 3v18h18 M7 16v-4m5 4V8m5 8V4',
 code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 pen:'M3 21l3-8L17 2l5 5-11 11z M14 5l5 5 M6 13l5 5',
 radio:'M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 7q-5 5 0 10 M17 7q5 5 0 10 M4 4q-7 8 0 16M20 4q7 8 0 16'
};
const maps={
 inicio:['Inicio','', [['CV','cv','cv','Alexis Pérez'],['Streams','streams','streams','AlexDom104']]],
 cv:['CV','inicio',[
 ['Portafolio','folio','folder'],['Servicios','servicios.html','case'],['Contacto','https://wa.me/message/HWRBARPCG3FXI1','chat'],['Cómo trabajo','enfoque','fx'],['Perfil','sobremi.html','person'],['CV en PDF',cvURL,'cv']]],
 streams:['Streams','inicio',[
 ['Twitch','https://twitch.tv/alexdom104','radio'],['Música','musica.html','music'],['Sorteos','sorteos.html','ticket'],['Redes','redes.html','chat'],['Canales','canales.html','streams'],['YouTube','https://youtube.com/@alexdom104','play']]],
 folio:['Portafolio','cv',[
 ['Identidad','identidad','pen'],['Publicidad','anuncios','case'],['620 AM','radio','radio'],['GREMOL','gremol','chart'],['UHA Global','uha','folder'],['AlexDom104','marca','streams'],['Tecnología','tecnologia','code'],['IA creativa','ia','fx']]]
};
const embedded={'sobremi.html':'Perfil','canales.html':'Canales','musica.html':'Música','sorteos.html':'Sorteos','redes.html':'Redes','servicios.html':'Servicios'};
const fallback=location.pathname.endsWith('portafolio.html')?'folio':location.pathname.endsWith('streams.html')?'streams':'inicio';
const canvas=$('space'),ctx=canvas.getContext('2d'),bg=document.createElement('canvas'),layer=bg.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches, scene,buttons=[],width,height,points=[],dust=[],last=0,clock=0,frame,mouse=[0,0],focusKey='',currentTopic,page,down;
function go(key){location.hash=key}
function route(){
 const fragment=location.hash.slice(1);
 const id=fragment==='canales'?'canales.html':fragment||fallback;
 const topic=Object.hasOwn(topics,id);
 const tool=Object.hasOwn(embedded,id);
 const key=topic?(id==='enfoque'?'cv':'folio'):tool?(['sobremi.html','servicios.html'].includes(id)?'cv':'streams'):Object.hasOwn(maps,id)?id:id==='canales'?'streams':fallback;
 if(!topic&&!tool&&$('viewer').open){$('viewer').close();$('inside').replaceChildren();currentTopic=null}
 if(key!==scene)makeMap(key);
 if(topic||tool)openViewer(id,topic);
 else if(focusKey){buttons.find(n=>n.dataset.key===focusKey)?.focus({preventScroll:true});focusKey=''}
}
function node([title,key,icon,sub],type,rose){
 const external=key.startsWith('https:');
 const n=document.createElement(external?'a':'button');
 if(external){n.href=key;n.target='_blank';n.rel='noopener'}
 else n.onclick=()=>go(key);
 n.dataset.key=key;n.className='node '+type+(rose?' rose':'');
 if(type==='core')n.setAttribute('aria-label','Volver a '+maps[key][0]);
 n.innerHTML=(icon?'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[icon]+'"/></svg>':'')+'<strong>'+title+'</strong>'+(sub?'<small>'+sub+'</small>':'');
 $('stars').append(n);buttons.push(n);
}
function makeMap(key){
 const [title,parent,branches]=maps[key];
 const origin=points[buttons.findIndex(n=>n.dataset.key===key)]||[width/2,height/2];
 $('world').dataset.scene=key;
 $('identity').querySelector('img').src=key==='streams'?'Images/Logo.png':'Images/AlexDom104.png';
 scene=key;buttons=[];$('stars').replaceChildren();
 document.title=(key==='inicio'?'Alexis Pérez':title)+' · AlexDom104';
 $('heading').textContent=key==='inicio'?'Elige CV o Streams':title;
 $('hint').textContent=key==='inicio'?'Elige un orbe para explorar':key==='folio'?'Explora los proyectos por categoría':'Elige una rama para explorar';
 $('back').hidden=!parent;$('back').onclick=()=>go(parent);
 if(parent)node([title,parent,null,'← '+maps[parent][0]],'core',key==='streams');
 branches.forEach((b,i)=>node(b,parent?'leaf':'primary',key==='streams'||(!parent&&i===1)||(key==='folio'&&i>4)));
 layout();
 if(!paused)buttons.forEach((n,i)=>{
  const [x,y]=points[i];
  n.animate([{opacity:0,scale:.4,transform:'translate('+(origin[0]-x)+'px,'+(origin[1]-y)+'px)'},{opacity:1,scale:1,transform:'none'}],{duration:540,delay:i*42,fill:'backwards',easing:'cubic-bezier(.16,.85,.3,1)'});
 });
}
function layout(){
 width=$('world').clientWidth;height=$('world').clientHeight;
 const portrait=width<height*.95,compact=height<500,mid=height*(compact ? .56 : .514);
 const available=height-(compact?76:height<700?120:165);
 const count=buttons.length-1;
 points=buttons.map((n,i)=>{
  let x=width/2,y=mid,d;
  if(!maps[scene][1]){
   d=portrait?Math.min(width*.56,available*.38,295):Math.min(width*.255,available*.64,340);
   const offset=(i?1:-1)*(portrait?Math.min(available*.255,d*.77):Math.min(width*.215,d*.91));
   if(portrait)y+=offset;else x+=offset;
  }else{
   const radiusX=Math.min(width*.335,available*.69,470), radiusY=Math.min(available*.373,width*.5,340);
   const leaf=Math.min(142,radiusY*(count===8 ? .59 : .7),radiusX*.49);
   if(!i)d=Math.min(210,leaf*1.45,radiusY*1.02);
   else{
    const a=(i-1)*Math.PI*2/count-Math.PI/2;
    d=leaf;x+=radiusX*Math.cos(a);y+=radiusY*Math.sin(a);
   }
   if(portrait||width<610&&height>500){
    x=width/2;y=mid;
    const rows=count/2;
    d=i?Math.min(114,width*.245,available/(rows+.65)):Math.min(width*.267,available*.24,137);
    if(i){
     const right=(i-1)%2;
     const row=Math.floor((i-1)/2);
     const t=(row/(rows-1)-.5);
     x+=(right?1:-1)*width*(.332-.128*Math.abs(t));
     y+=t*Math.min(available*.75,rows*d*1.26);
    }
   }
  }
  n.style.cssText='--x:'+x+'px;--y:'+y+'px;--d:'+d+'px';
  return [x,y,d/2,n.classList.contains('rose')?'239,80,133':'112,221,216'];
 });
 const scale=Math.min(devicePixelRatio,2);
 for(const c of [bg,canvas]){c.width=width*scale;c.height=height*scale;c.getContext('2d').setTransform(scale,0,0,scale,0,0)}
 backdrop();draw();
}
function backdrop(){
 let seed=7351;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 layer.fillStyle='#050913';layer.fillRect(0,0,width,height);
 function mist(x,y,r,color,power){
  const g=layer.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'rgba('+color+','+power+')');g.addColorStop(1,'rgba('+color+',0)');
  layer.fillStyle=g;layer.fillRect(x-r,y-r,r*2,r*2);
 }
 mist(width*.48,height*.49,width*.7,'10,49,91',.44);
 for(const [x,y,r,color] of points){
  mist(x,y,r*2.7,color,.12);
  for(let i=0;i<70;i++){
   const a=rand()*Math.PI*2,rr=(.9+rand()*1.4)*r;
   mist(x+Math.cos(a)*rr,y+Math.sin(a)*rr,r*(.25+rand()*.7),color,.026*rand());
  }
 }
 dust=[];
 for(let i=0;i<width*height/490;i++){
  const x=rand()*width,y=rand()*height,sz=.21+rand()**4*1.1;
  layer.fillStyle='rgba(206,234,255,'+(.1+rand()*.53)+')';layer.beginPath();layer.arc(x,y,sz,0,7);layer.fill();
  if(i%17===0)dust.push([x,y,rand()*6,sz]);
 }
}
function draw(){
 ctx.drawImage(bg,0,0,width,height);
 for(const [x,y,phase,r] of dust){
  ctx.fillStyle='rgba(226,247,255,'+(.45+.4*Math.sin(clock*1.35+phase))+')';
  ctx.beginPath();ctx.arc(x+mouse[0]*phase*2,y+mouse[1]*phase*2,r*1.6,0,7);ctx.fill();
 }
 const home=scene==='inicio';
 points.forEach(([x,y,r,c],i)=>{
  if(i){
   const [x0,y0]=points[0],dx=x-x0,dy=y-y0;
   const grad=ctx.createLinearGradient(x0,y0,x,y);
   grad.addColorStop(0,'rgba('+points[0][3]+',.8)');grad.addColorStop(1,'rgba('+c+',.75)');
   for(let j=0;j<(home?7:1);j++){
    const spread=home?(j-3)*.079:.11*(i%2?1:-1);
    const ax=x0+dx*.4-dy*spread,ay=y0+dy*.4+dx*spread,bx=x0+dx*.6+dy*spread,by=y0+dy*.6-dx*spread;
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.bezierCurveTo(ax,ay,bx,by,x,y);
    ctx.lineWidth=home ? .85 : 1.35;ctx.strokeStyle=grad;ctx.globalAlpha=home ? .53 : .7;ctx.stroke();ctx.globalAlpha=1;
    const t=(clock*.135+i*.323+j*.121)%1,u=1-t;
    const bez=(a,b,h,d)=>u**3*a+3*u*u*t*b+3*t*t*u*h+t**3*d;
    ctx.fillStyle='#fff';ctx.shadowColor='rgb('+c+')';ctx.shadowBlur=9;ctx.beginPath();ctx.arc(bez(x0,ax,bx,x),bez(y0,ay,by,y),home?1.6:2.3,0,7);ctx.fill();ctx.shadowBlur=0;
   }
  }
  if(home||!i){
   ctx.save();ctx.translate(x,y);
   for(let j=0;j<(home?4:1);j++){
    const tilt=(i?1:-1)*(.35+j*.06)+mouse[1]*.06;
    const rx=r*(1.42+j*.08),ry=r*(.54+j*.11);
    ctx.beginPath();ctx.ellipse(0,0,rx,ry,tilt,0,7);ctx.lineWidth=.9;
    ctx.strokeStyle='rgba('+c+','+(.4-j*.075)+')';ctx.stroke();
    ctx.save();ctx.rotate(tilt);
    for(let k=0;k<3;k++){
     const a=clock*(.25+j*.055)*(i?1:-1)+j*1.67+k*2.1;
     ctx.beginPath();ctx.arc(rx*Math.cos(a),ry*Math.sin(a),k===0?3.8:1.6,0,7);
     ctx.shadowColor='rgb('+c+')';ctx.shadowBlur=10;ctx.fillStyle=k?'rgb('+c+')':'#fff';ctx.fill();
    }
    ctx.restore();
   }
   ctx.restore();
  }
 });
}
function loop(now){
 if(now-last>31){clock+=Math.min(now-last,80)/1000;last=now;draw()}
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

function openViewer(id,isTopic){
 const v=$('viewer'),box=$('inside');
 focusKey=id;currentTopic=isTopic?id:null;
 $('caption').textContent=isTopic?topics[id][0]:embedded[id];
 $('outside').href=isTopic?pdfURL:id;
 $('outside').textContent=isTopic?'PDF completo ↗':'Abrir aparte ↗';
 if(!v.open)v.showModal();
 sync();
 if(!isTopic){
  const frame=document.createElement('iframe');
  frame.title=embedded[id];frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write';
  frame.src=id+(location.hash==='#canales'?'#canales':'');
  box.replaceChildren(frame);
  return;
 }
 const [name,first,end,description,titles,links=[]]=topics[id];
 box.innerHTML='<div class="gallery"><div class="stage"><div class="paper" tabindex="0"><img id="sheet" alt=""></div><div class="pager"><button class="flip" aria-label="Anterior">‹</button><span id="number"></span><button class="flip" aria-label="Siguiente">›</button><button id="zoom">Ampliar</button></div></div><div class="copy"><small id="section"></small><h2 id="piece"></h2><p></p><div class="preview"></div><div id="extras"></div></div></div>';
 const paper=box.querySelector('.paper'),thumbs=box.querySelector('.preview');
 $('section').textContent=name.toUpperCase();box.querySelector('p').textContent=description;
 for(const [label,href] of [...links,['Ver servicios','servicios.html']]){
  const a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener';a.textContent=label+' ↗';$('extras').append(a);
 }
 function zoom(value){
  paper.classList.toggle('zoom',value);$('zoom').textContent=value?'Ajustar':'Ampliar';
  paper.scrollLeft=0;paper.scrollTop=0;
 }
 function show(num){
  page=num>end?first:num<first?end:num;
  zoom(false);$('sheet').src='Images/folio/'+page+'.webp';
  $('sheet').alt=name+' · '+titles[page-first];
  $('piece').textContent=titles[page-first];
  $('number').textContent=(page-first+1)+' / '+(end-first+1);
  [...thumbs.children].forEach((n,i)=>n.setAttribute('aria-current',i===page-first));
  if(!paused)$('sheet').animate([{opacity:.35,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:260});
 }
 titles.forEach((title,i)=>{
  const btn=document.createElement('button');btn.title=title;btn.setAttribute('aria-label',title);
  btn.innerHTML='<img src="Images/folio/t'+(first+i)+'.webp" alt="">';
  btn.onclick=()=>show(first+i);thumbs.append(btn);
 });
 const [prev,next]=box.querySelectorAll('.flip');
 prev.onclick=()=>show(page-1);next.onclick=()=>show(page+1);
 $('zoom').onclick=()=>zoom(!paper.classList.contains('zoom'));
 paper.onclick=()=>{if(down!==true)$('zoom').click();down=null};
 paper.ontouchstart=e=>{down=e.touches[0].clientX};
 paper.ontouchend=e=>{
  if(typeof down!=='number'||paper.classList.contains('zoom'))return;
  const dx=e.changedTouches[0].clientX-down;
  if(Math.abs(dx)>50){show(page+(dx<0?1:-1));down=true}else down=null;
 };
 show(first);
}
$('close').onclick=()=>go(scene);
$('viewer').oncancel=e=>{e.preventDefault();go(scene)};
$('viewer').onclose=sync;
window.addEventListener('keydown',e=>{
 if($('viewer').open){
  if(currentTopic&&!document.querySelector('.paper.zoom')){
   const flips=document.querySelectorAll('.flip');
   if(e.key==='ArrowLeft')flips[0].click();
   if(e.key==='ArrowRight')flips[1].click();
  }
 }else if(e.key==='Escape'&&scene!=='inicio')go(maps[scene][1]);
});
route();sync();
