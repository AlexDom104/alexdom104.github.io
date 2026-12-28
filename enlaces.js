// Las referencias públicas se comparten sin perder la posición en el mapa.
(()=>{
  let timer;
  const notice=document.createElement('output');
  notice.className='link-notice';
  notice.setAttribute('aria-live','polite');
  document.body.append(notice);
  async function copy(address){
    clearTimeout(timer);
    notice.replaceChildren();
    try{
      await navigator.clipboard.writeText(address);
      notice.textContent='Enlace copiado';
    }catch{
      const text=document.createElement('input');
      text.readOnly=true;
      text.value=address;
      text.setAttribute('aria-label','Enlace para copiar');
      notice.append('Copia este enlace ',text);
      text.select();
    }
    timer=setTimeout(()=>notice.replaceChildren(),notice.children.length?15000:2200);
  }
  document.addEventListener('click',e=>{
    const item=e.target.closest('[data-copy]');
    if(item){e.preventDefault();copy(item.dataset.copy)}
  });
  document.addEventListener('keydown',e=>{
    if(e.target.matches('a[data-copy]')&&['Enter',' '].includes(e.key)){
      e.preventDefault();e.target.click();
    }
  });
})();
