'use strict';
const field = id => document.getElementById(id);
const key = 'alexdom104.directos.v1';
const statusText = text => field('notice').textContent = text;
let sessions = [], selected = 0, saved;
const session = () => sessions[selected];
function save(change) {
  try {
    if (localStorage.getItem(key) !== saved) return statusText('Hay cambios en otra pestaña. Recarga antes de continuar.');
    const next = JSON.parse(JSON.stringify(sessions));
    change(next);
    const data = JSON.stringify(next);
    localStorage.setItem(key, data);
    saved = data;
    sessions = next;
    render();
  } catch {
    statusText('No se pudo guardar. Comprueba el almacenamiento del navegador.');
  }
}
function create() {
  const id = 'D' + Date.now();
  save(list => list.unshift({id,closed:false,counts:{}}));
}
function update(nick, delta) {
  if (!session() || session().closed || !/^[a-z0-9_]{1,25}$/.test(nick)) return;
  const count = (Object.hasOwn(session().counts,nick) ? session().counts[nick] : 0) + delta;
  if (count > 5 || count < 0) return statusText('Límite de 5 tickets por directo.');
  statusText('@' + nick + ' · ' + count + ' de 5 tickets');
  save(list => {
    const map = list[selected].counts;
    if (count) Object.defineProperty(map,nick,{value:count,enumerable:true,configurable:true});
    else delete map[nick];
  });
}
function render() {
  const s = session(), entries = Object.entries(s.counts);
  field('sessions').replaceChildren(...sessions.map((item,i) => new Option(
    new Date(Number(item.id.slice(1))).toLocaleString('es-MX') + (item.closed?' · Cerrado':' · Abierto'), i)));
  field('sessions').value = selected;
  field('redeem').style.display = s.closed?'none':'flex';
  field('closeSession').disabled = s.closed;
  field('start').disabled = sessions.some(item=>!item.closed);
  field('download').disabled = !entries.length || !s.closed;
  const sum = entries.reduce((sum,[,n])=>sum+n,0);
  field('summary').textContent = sum+' tickets · '+sum*2+' puntos';
  field('rows').replaceChildren();
  for (const [name,num] of entries) {
    const row = document.createElement('div');
    row.className='ap-line';
    const label=document.createElement('span');
    label.textContent='@'+name+' · '+num+'/5 · '+num*2+' pts';
    row.append(label);
    if (!s.closed) for (const delta of [-1,1]) {
      const btn=document.createElement('button');
      btn.textContent=delta===1?'+1':'−1';
      btn.disabled=delta===1 && num===5;
      btn.onclick=()=>update(name,delta);
      row.append(btn);
    }
    field('rows').append(row);
  }
}
field('redeem').onsubmit=e=>{
  e.preventDefault();
  update(field('nick').value.replace(/^@/,'').toLowerCase(),1);
  field('nick').select();
};
field('sessions').onchange=e=>{selected=Number(e.target.value);statusText('');render()};
field('start').onclick=()=>{selected=0;statusText('');create()};
field('closeSession').onclick=()=>{
  if (confirm('¿Cerrar el directo? Ya no podrás modificar sus canjes.')) {
    statusText('Directo cerrado. Descarga el CSV si hubo canjes.');
    save(list=>list[selected].closed=true);
  }
};
field('download').onclick=()=>{
  const s=session();
  const csv=['Directo,Nick,Tickets,Puntos',...Object.entries(s.counts).map(([nick,n])=>[s.id,nick,n,n*2].join(','))].join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download=s.id+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
try {
  saved=localStorage.getItem(key);
  if(saved) sessions=JSON.parse(saved);
  if(sessions.length)render();else create();
} catch {statusText('No se pudo abrir el historial de este navegador.');}
