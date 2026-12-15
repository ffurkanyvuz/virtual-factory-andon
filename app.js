'use strict';
const S=window.FactorySim, select=(s)=>document.querySelector(s);
let state=S.create(), playing=true;
const fmt=(n)=>new Intl.NumberFormat('tr-TR').format(n);
const pct=(n)=>'%'+(n*100).toLocaleString('tr-TR',{maximumFractionDigits:1});
const time=(n)=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
select('#lines').innerHTML=state.lines.map((line,i)=>`<article aria-label="${line.name}"><div class="top"><h2>${line.name}</h2><span class="badge"></span></div><div class="lineflow"><div class="flow"><span class="station" data-station="feed">Boş besleme</span><span class="station">İşleme</span><span class="station" data-station="out">Dolu alma</span></div><div class="belt" aria-hidden="true"></div></div><p class="oee"></p><div class="kv"><div><small>Kullanılabilirlik</small><span data-key="availability"></span></div><div><small>Performans</small><span data-key="performance"></span></div><div><small>Kalite</small><span data-key="quality"></span></div></div><p class="counts"></p><div class="actions"><button data-i="${i}" data-stop="feed">Beslemeyi durdur</button><button data-i="${i}" data-stop="out">Dolu almayı durdur</button><button data-i="${i}" data-stop="resume">Devam et</button></div></article>`).join('');
const cards=[...select('#lines').children];
function update(){
  select('#clock').textContent=time(state.minute);
  select('#toggle').textContent=playing?'Duraklat':'Başlat';
  state.lines.forEach((line,i)=>{
    const card=cards[i], m=S.metrics(line,state.minute);
    const badge=card.querySelector('.badge');
    badge.textContent=line.reason ? S.reasons[line.reason]+' · '+(state.minute-line.since)+' dk' : 'Çalışıyor';
    badge.classList.toggle('stop',!!line.reason);
    card.querySelector('.lineflow').classList.toggle('halted',!playing||!!line.reason);
    card.querySelectorAll('[data-station]').forEach(s=>s.classList.toggle('blocked',s.dataset.station===line.reason));
    card.querySelector('.oee').textContent='OEE '+(state.minute?pct(m.oee):'—');
    Object.keys(m).forEach(k=>{const cell=card.querySelector('[data-key="'+k+'"]'); if(cell) cell.textContent=state.minute?pct(m[k]):'—';});
    card.querySelector('.counts').textContent=fmt(line.good)+' sağlam / '+fmt(line.total)+' toplam · '+(state.minute-line.run)+' dk toplam duruş';
    card.querySelectorAll('button').forEach(b=>b.disabled=b.dataset.stop==='resume'?!line.reason:!!line.reason);
  });
  const items=state.events.length ? state.events.map(e=>time(e.minute)+' · '+e.message) : ['Henüz olay yok. Duruş başlatmak için bir hat seç.'];
  const log=select('#log'); log.replaceChildren(...items.map(item=>{const li=document.createElement('li'); li.textContent=item; return li;}));
}
select('#lines').addEventListener('click',e=>{
  const b=e.target.closest('button[data-stop]'); if(!b)return;
  S.setStop(state,Number(b.dataset.i),b.dataset.stop==='resume'?null:b.dataset.stop); update();
});
select('#toggle').addEventListener('click',()=>{playing=!playing; update();});
select('#step').addEventListener('click',()=>{playing=false; S.advance(state); update();});
select('#reset').addEventListener('click',()=>{state=S.create(); playing=false; update();});
setInterval(()=>{if(playing){S.advance(state);update();}},1000);
update();

