(()=>{
  const $=selector=>document.querySelector(selector);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const community=document.body.dataset.zone==='canal';
  const nav=$('.ap-links');
  if(!nav)return;
  if(window.self!==window.top && ['#desde-mapa','#canales'].includes(location.hash)){
    document.querySelector('.ap-bar').hidden=true;
    document.addEventListener('click',event=>{
      const a=event.target.closest('a[href]');
      if(!a||a.target==='_blank')return;
      const page=a.getAttribute('href');
      if(!/^[a-z]+\.html(?:#[a-z]+)?$/.test(page))return;
      event.preventDefault();
      window.parent.postMessage({type:'map-route',page},'*');
    });
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!document.querySelector('dialog[open]'))window.parent.postMessage({type:'map-close'},'*');
    });
    return;
  }
  const shortcuts=[
    ['Inicio','index','Alexis Pérez'],['CV','sobremi','Trayectoria y formación'],['Portafolio','portafolio','Casos de trabajo'],['Servicios','servicios','Paquetes y cotización'],
    ['Comunidad','streams','AlexDom104 y directos de Twitch'],['Música','musica','Álbumes y videos'],['Sorteos','sorteos','Fechas y participación'],['Redes','redes','Todos los canales']
  ];
  const menu=document.createElement('dialog');
  menu.className='ap-finder';
  menu.setAttribute('aria-label','Ir a una sección');
  menu.innerHTML='<form method="dialog"><strong>¿Qué estás buscando?</strong><button aria-label="Cerrar">×</button></form><input type="search" autofocus placeholder="Buscar una sección" aria-label="Buscar sección"><div></div>';
  document.body.append(menu);
  const trigger=document.createElement('button');
  trigger.className='ap-open';trigger.type='button';trigger.setAttribute('aria-label','Menú de secciones');trigger.setAttribute('aria-haspopup','dialog');
  trigger.innerHTML='<span aria-hidden="true">☰</span> Menú';
  nav.append(trigger);
  const search=menu.querySelector('input'),results=menu.querySelector('div');
  const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function filter(){
    const q=norm(search.value.trim());
    results.replaceChildren();
    for(const [name,url,description] of shortcuts){
      if(!norm(name+' '+description).includes(q))continue;
      const a=document.createElement('a');
      a.href=url+'.html';a.innerHTML='<span>'+name+'<small>'+description+'</small></span> →';
      results.append(a);
    }
    if(!results.children.length)results.textContent='Sin resultados. Prueba con otra palabra.';
  }
  trigger.onclick=()=>{search.value='';filter();menu.showModal();search.focus()};
  search.oninput=filter;
  search.onkeydown=e=>{if(e.key==='Enter')results.querySelector('a')?.click()};
  menu.onclick=e=>{if(e.target===menu||e.target.closest('a'))menu.close()};
  window.addEventListener('keydown',e=>{
    if(e.key==='/'&&!menu.open&&!e.target.matches('input,textarea,select,[contenteditable]')){
      e.preventDefault();trigger.click();
    }
  });
  const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(isIntersecting){
      if(!reduced.matches)target.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:540,easing:'cubic-bezier(.2,.7,.25,1)'});
      reveal.unobserve(target);
    }
  }));
  document.querySelectorAll('.ap-case,.ap-project,.ap-page .ap-note,.ap-line,.bio-section,.album').forEach(n=>reveal.observe(n));
  const hero=$('.ap-cover');
  if(!hero)return;
  const actions=community?[
    ['Directos','Twitch, YouTube y más','#canales','▶'],
    ['Música','Explorar los álbumes','musica.html','♫'],
    ['Sorteos','Canjes y fechas','sorteos.html','✦']
  ]:[
    ['Busco tu CV','Experiencia y formación','sobremi.html','↗'],
    ['Quiero contratarte','Paquetes y cotización','servicios.html','↗'],
    ['Vengo de Twitch','Directos, música y sorteos','streams.html','▶']
  ];
  const dock=document.createElement('div');
  dock.className='ap-dock';
  for(const [title,caption,url,icon] of actions){
    const a=document.createElement('a');
    a.href=url;
    a.innerHTML='<span><strong>'+title+'</strong><small>'+caption+'</small></span><b>'+icon+'</b>';
    dock.append(a);
  }
  hero.after(dock);
  if(community)$('.ap-two').id='canales';
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');hero.prepend(canvas);
  const ctx=canvas.getContext('2d');
  let w,h,frame=0,visible=true,mx=0,my=0,x=0,y=0;
  function size(){
    w=hero.clientWidth;h=hero.clientHeight;
    const r=Math.min(2,devicePixelRatio||1);
    canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r);
    draw(0);
  }
  function draw(time){
    ctx.clearRect(0,0,w,h);
    const mobile=matchMedia('(max-width:700px)').matches;
    const cx=w*(mobile ? .5 : .76),cy=mobile?130:h/2;
    const radius=mobile?Math.min(w*.4,125):Math.min(w*.21,h*.47);
    x+=(mx-x)*.065;y+=(my-y)*.065;
    ctx.save();ctx.translate(cx+x*15,cy+y*13);
    for(let i=0;i<3;i++){
      ctx.beginPath();
      const r=radius*(1+i*.12);
      const start=i*2+time*.00017*(i%2?-1:1);
      ctx.arc(0,0,r,start,start+Math.PI*1.34);
      ctx.strokeStyle=i===1?'#EF5085':'#70DDD8';ctx.globalAlpha=.55;
      ctx.setLineDash(i===2?[2,9]:[]);ctx.lineWidth=i===0?1.3:1;ctx.stroke();
      ctx.beginPath();ctx.arc(r*Math.cos(start),r*Math.sin(start),i===2?3:5,0,Math.PI*2);
      ctx.fillStyle=ctx.strokeStyle;ctx.globalAlpha=1;ctx.fill();
    }
    ctx.restore();
  }
  function tick(time){draw(time);frame=requestAnimationFrame(tick)}
  function toggle(){
    cancelAnimationFrame(frame);
    if(visible&&!reduced.matches)frame=requestAnimationFrame(tick);else draw(0);
  }
  hero.onpointermove=e=>{
    const rect=hero.getBoundingClientRect();
    mx=2*(e.clientX-rect.left)/w-1;my=2*(e.clientY-rect.top)/h-1;
  };
  hero.onpointerleave=()=>{mx=0;my=0};
  new ResizeObserver(size).observe(hero);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;toggle()}).observe(hero);
  reduced.addEventListener('change',toggle);
})();
