'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const fmt=n=>Number(n||0).toLocaleString('pt-BR');
const store={get(k,d){try{const v=localStorage.getItem('vdv_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('vdv_'+k,JSON.stringify(v));return true}catch(e){return false}}};
let D={layouts:[],skins:[],trophies:[],cat:null,game:null};
let tab='varredura';
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3200)}
async function copyText(txt,okMsg){
  try{await navigator.clipboard.writeText(txt);toast(okMsg||'✅ Copiado!');return true}
  catch(e){
    const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();
    let ok=false;try{ok=document.execCommand('copy')}catch(_){}
    ta.remove();toast(ok?(okMsg||'✅ Copiado!'):'Não consegui copiar automaticamente — copie manualmente: '+txt);return ok;
  }
}
/* ---------- troféus / métricas locais ---------- */
function metrics(){return store.get('metrics',{})}
function bump(key,val,mode){
  const m=metrics();const cur=m[key];
  if(mode==='set')m[key]=Math.max(Number(cur||0),Number(val||0));
  else if(mode==='addset'){const a=new Set(cur||[]);a.add(val);m[key]=[...a]}
  else m[key]=Number(cur||0)+Number(val||1);
  store.set('metrics',m);checkTrophies();return m;
}
function metricValue(metric){
  const m=metrics();
  if(metric==='visitDays')return (store.get('visitDays',[])).length;
  if(metric==='streakBest')return streak().best;
  if(metric==='unlockedCount')return store.get('unlocked',[]).filter(id=>id!=='platina-da-vila').length;
  const v=m[metric];return Array.isArray(v)?v.length:Number(v||0);
}
function streak(){
  const days=[...new Set(store.get('visitDays',[]))].sort();
  let best=0,run=0,prev=null;
  for(const d of days){const t=new Date(d+'T12:00:00');run=(prev&&t-prev===86400000)?run+1:1;best=Math.max(best,run);prev=t}
  const today=new Date().toISOString().slice(0,10);
  let cur=0;const set=new Set(days);let d=new Date(today+'T12:00:00');
  while(set.has(d.toISOString().slice(0,10))){cur++;d=new Date(d-86400000)}
  return{best,cur,days};
}
function sound(tier){
  if(store.get('soundOn',true)===false)return;
  const vol={baixo:.05,medio:.12,alto:.22}[store.get('soundVol','medio')]||.12;
  try{
    const ctx=sound.ctx||(sound.ctx=new(window.AudioContext||window.webkitAudioContext)());
    const notes={bronze:[523,659],prata:[523,659,784],ouro:[523,659,784,1047],platina:[523,659,784,1047,1319,1568]}[tier]||[523];
    notes.forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(vol,ctx.currentTime+i*.13);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+i*.13+.35);o.connect(g).connect(ctx.destination);o.start(ctx.currentTime+i*.13);o.stop(ctx.currentTime+i*.13+.4)});
  }catch(e){}
}
function checkTrophies(){
  if(!D.trophies.length)return;
  const unlocked=new Set(store.get('unlocked',[]));let changed=false;
  for(const t of D.trophies){
    if(!unlocked.has(t.id)&&metricValue(t.metric)>=t.target){unlocked.add(t.id);changed=true;sound(t.tier);toast('🏆 Troféu desbloqueado: '+t.name)}
  }
  if(changed)store.set('unlocked',[...unlocked]);
}
function registerVisit(){
  const today=new Date().toISOString().slice(0,10);const days=store.get('visitDays',[]);
  if(!days.includes(today)){days.push(today);store.set('visitDays',days)}
  const h=new Date().getHours();if(h>=23||h<5)bump('night',1,'set');
}
/* ---------- alarmes ---------- */
function alarms(){return store.get('alarms',[])}
function saveAlarm(a){
  const list=alarms();if(list.length>=60){toast('Limite de 60 alarmes atingido. Apague um para criar outro.');return false}
  list.push(a);store.set('alarms',list);bump('alarms');if(a.kind==='skin')bump('skinAlarms');return true;
}
function icsFor(a){
  const dt=new Date(a.when);const f=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const rule=a.repeat==='daily'?'RRULE:FREQ=DAILY':a.repeat==='weekly'?'RRULE:FREQ=WEEKLY':a.repeat==='monthly'?'RRULE:FREQ=MONTHLY':'';
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//BR VIRTUAL 10//Varredura da Vila Clash of Clans//PT','BEGIN:VEVENT','UID:'+a.id+'@varreduradavila','DTSTAMP:'+f(new Date()),'DTSTART:'+f(dt),'SUMMARY:⏰ '+a.title,rule,'DESCRIPTION:Alarme da Varredura da Vila — Clash of Clans (BR VIRTUAL 10) — material de fã.','END:VEVENT','END:VCALENDAR'].filter(Boolean).join('\r\n');
  const url=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
  const link=document.createElement('a');link.href=url;link.download='alarme-varredura.ics';link.click();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
function alarmFormHTML(kind,title,when){
  const kinds=(D.cat?.alarms?.kinds||[{key:'outro',label:'Outro'}]);
  return `<form class="alarm-form" data-kind="${esc(kind||'outro')}">
    <label>Título<input name="title" required value="${esc(title||'')}" placeholder="Ex.: Construtor liberando"></label>
    <label>Tipo<select name="kind">${kinds.map(k=>`<option value="${k.key}"${k.key===kind?' selected':''}>${k.icon||''} ${esc(k.label)}</option>`).join('')}</select></label>
    <label>Quando<input name="when" type="datetime-local" required value="${esc(when||'')}"></label>
    <label>Avisar<select name="before"><option value="0">Na hora</option><option value="15">15 min antes</option><option value="60">1 hora antes</option><option value="180">3 horas antes</option><option value="1440">1 dia antes</option></select></label>
    <label>Repetir<select name="repeat">${(D.cat?.alarms?.repeats||[{key:'none',label:'Só uma vez'}]).map(r=>`<option value="${r.key}">${esc(r.label)}</option>`).join('')}</select></label>
    <button class="btn" type="submit">⏰ Programar alarme</button>
  </form>`;
}
function bindAlarmForms(root){
  root.querySelectorAll('.alarm-form').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault();const fd=new FormData(form);
      const a={id:Date.now().toString(36),title:String(fd.get('title')).trim(),kind:String(fd.get('kind')),when:new Date(String(fd.get('when'))).getTime()-Number(fd.get('before')||0)*60000,repeat:String(fd.get('repeat'))};
      if(!a.title||!a.when)return;
      if(saveAlarm(a)){toast('⏰ Alarme programado neste aparelho!');if(confirm('Baixar também o arquivo de calendário (.ics) para avisar com o app fechado?'))icsFor(a);render()}
    });
  });
}
function checkAlarms(){
  const now=Date.now();let list=alarms();let changed=false;
  for(const a of list){
    if(!a.fired&&a.when<=now){
      a.fired=true;changed=true;toast('⏰ '+a.title);
      if('Notification' in window&&Notification.permission==='granted'&&store.get('cookies',null)==='accept'){try{new Notification('Varredura da Vila — Clash of Clans',{body:a.title})}catch(e){}}
      sound('prata');
    }
  }
  if(changed)store.set('alarms',list);
}
/* ---------- varredura ---------- */
const RES=['gold','elixir','dark','gems'];
function scanVillage(v){
  const items=D.game.items;const byId={};items.forEach(i=>byId[i.id]=i);
  const thEntry=(v.buildings||[]).find(b=>b.data===1000001);
  const th=thEntry?thEntry.lvl:1;
  let builders=0;(v.buildings||[]).forEach(b=>{if(b.data===1000015||b.data===1000064)builders+=(b.cnt||1)});
  builders=Math.min(6,Math.max(1,builders||5));
  const rows=[];const queues={builder:0,lab:0,pet:0,hero:0,equip:0};
  const queueStats={builder:{items:0,done:0,total:0},lab:{items:0,done:0,total:0},pet:{items:0,done:0,total:0},hero:{items:0,done:0,total:0}};
  const costs={};let doneLevels=0,totalLevels=0;const evolving=[];
  const labEntry=(v.buildings||[]).find(b=>b.data===1000007);
  const labLvl=labEntry?labEntry.lvl:0;
  const labMax=th>=3?Math.min(17,th-2):0;
  const labItem=byId[1000007];
  let labUpgradeSec=0;
  if(labItem)for(let l=labLvl;l<labMax;l++)labUpgradeSec+=(labItem.levels[l]||[])[2]||0;
  if(labEntry&&labEntry.timer)labUpgradeSec=Math.max(0,labUpgradeSec-((labItem.levels[labLvl]||[])[2]||0))+labEntry.timer;
  const fields=[...new Set(items.map(i=>i.field))];
  for(const field of fields){
    const entries=v[field]||[];
    const have={};
    entries.forEach(e=>{have[e.data]=have[e.data]||[];for(let n=0;n<(e.cnt||1);n++)have[e.data].push(e)});
    items.filter(i=>i.field===field).forEach(item=>{
      const ownedAll=have[item.id]||[];
      let want;
      if(Array.isArray(item.counts))want=item.counts[th-1]||0;
      else if(field==='equipment')want=ownedAll.length?1:0;
      else want=(ownedAll.length||((item.levels[0]||[])[3]||99)<=th)?1:0;
      if(!want)return;
      const owned=ownedAll.slice(0,want);
      const maxLvl=field==='equipment'?item.levels.length:item.levels.reduce((m,l,idx)=>l[3]<=th?idx+1:m,0);
      if(!maxLvl)return;
      let remainSec=0,remainCost={};let minLvl=Infinity,doneHere=0;
      for(let n=0;n<want;n++){
        const e=owned[n];const lvl=e?e.lvl:0;minLvl=Math.min(minLvl,lvl);
        doneHere+=Math.min(lvl,maxLvl);doneLevels+=Math.min(lvl,maxLvl);totalLevels+=maxLvl;
        if(e&&e.timer){remainSec+=e.timer;evolving.push({name:item.name,sec:e.timer})}
        for(let l=lvl+(e&&e.timer?1:0);l<maxLvl;l++){
          const row=item.levels[l];if(!row)break;
          if(field==='equipment'){remainSec+=0;['shiny','glowy','starry'].forEach((r,idx)=>{remainCost[r]=(remainCost[r]||0)+(row[idx]||0)})}
          else{remainSec+=row[2]||0;const r=RES[row[1]]||'gold';remainCost[r]=(remainCost[r]||0)+(row[0]||0)}
        }
      }
      Object.entries(remainCost).forEach(([r,c])=>costs[r]=(costs[r]||0)+c);
      const q=field==='heroes'?'hero':field==='pets'?'pet':(item.queue||'builder');
      queues[q]=(queues[q]||0)+remainSec;
      if(queueStats[q]){queueStats[q].items++;queueStats[q].done+=doneHere;queueStats[q].total+=maxLvl*want}
      rows.push({name:item.name,cat:item.cat,queue:q,want,minLvl:minLvl===Infinity?0:minLvl,maxLvl,remainSec,remainCost});
    });
  }
  const builderDays=(queues.builder+queues.hero)/86400/builders;
  const days=Math.max(builderDays,(queues.lab||0)/86400,(queues.pet||0)/86400);
  const pct=totalLevels?Math.round(doneLevels/totalLevels*1000)/10:0;
  return{th,builders,rows,queues,queueStats,lab:{lvl:labLvl,max:labMax,upgradeSec:labUpgradeSec,researchSec:queues.lab||0},costs,days,pct,evolving:evolving.sort((a,b)=>a.sec-b.sec),tag:v.tag||''};
}
function fmtDur(sec){
  if(!sec)return'—';const d=Math.floor(sec/86400),h=Math.floor(sec%86400/3600);
  if(d>0)return d+'d'+(h?' '+h+'h':'');if(h>0)return h+'h';return Math.max(1,Math.round(sec/60))+'min';
}
function fmtLongDur(sec){
  if(!sec)return'0 dias';
  const days=Math.ceil(sec/86400);
  if(days<60)return days+(days===1?' dia':' dias');
  const years=Math.floor(days/365),months=Math.floor((days-years*365)/30),rest=days-years*365-months*30;
  const parts=[];
  if(years)parts.push(years+(years===1?' ano':' anos'));
  if(months)parts.push(months+(months===1?' mês':' meses'));
  if(rest&&!years)parts.push(rest+(rest===1?' dia':' dias'));
  return '≈ '+parts.join(' e ');
}
function costText(c){
  const labels=D.game.constants.costLabel;
  return Object.entries(c).filter(([,v])=>v>0).map(([r,v])=>fmt(v)+' '+(labels[r]||r)).join(' · ')||'—';
}
let lastScan=null,lastVillage=null;
function renderScanResult(v,isDemo){
  const r=scanVillage(v);lastScan=r;lastVillage=v;
  bump('scans');bump('scanProgress',Math.floor(r.pct),'set');bump('maxTh',r.th,'set');if(isDemo)bump('demo',1,'set');
  const date=new Date(Date.now()+r.days*86400000).toLocaleDateString('pt-BR');
  const cats={};r.rows.forEach(row=>{(cats[row.cat]=cats[row.cat]||[]).push(row)});
  const catLabels=D.game.constants.categoryLabel;
  const labDate=new Date(Date.now()+r.lab.researchSec*1000).toLocaleDateString('pt-BR');
  const q=(label,sec,div,key,extra)=>{
    const st=r.queueStats[key]||{items:0,done:0,total:0};
    const detail=extra||(st.total?`${st.done} de ${st.total} níveis no CV${r.th}`:'ainda não desbloqueado neste CV');
    return `<div class="item"><strong>${label}</strong><div class="big">${sec>0?fmtLongDur(sec/(div||1)):(st.total?'Maximizado 🎉':'—')}</div><p>${sec>0?'fila de evolução · '+fmtDur(sec/(div||1)):'tudo maximizado aqui 🎉'}<br>${detail}</p></div>`;
  };
  const labDetail=r.lab.max?`Prédio nível ${r.lab.lvl} → máximo ${r.lab.max} no CV${r.th}${r.lab.upgradeSec>0?' · falta '+fmtDur(r.lab.upgradeSec)+' de construtor no prédio':' · prédio maximizado'}<br>Pesquisas de tropas, feitiços e cerco: ${r.queueStats.lab.done} de ${r.queueStats.lab.total} níveis${r.lab.researchSec>0?' · pronto ~'+labDate:''}`:'Laboratório desbloqueia no CV3';
  return `<section class="card" id="scanResult">
    <h2>🔍 Sua vila: CV${r.th}${r.tag?' · '+esc(r.tag):''}</h2>
    <div class="big">${r.pct}%</div><p>do caminho até maximizar o CV${r.th}</p>
    <div class="progress"><i style="width:${Math.min(100,r.pct)}%"></i></div>
    <p><strong>${r.days<1?fmtDur(r.days*86400):fmtLongDur(r.days*86400)+' ('+Math.ceil(r.days)+' dias)'}</strong> para maximizar (estimativa com filas sempre ocupadas) — data estimada: <strong>${date}</strong>.</p>
    <label>Construtores trabalhando<select id="buildersSel">${[1,2,3,4,5,6].map(n=>`<option${n===r.builders?' selected':''}>${n}</option>`).join('')}</select></label>
    <div class="grid2">${q('🔨 Construtores ('+r.builders+')',r.queues.builder,r.builders,'builder')}${q('🧪 Laboratório',r.queues.lab,1,'lab',labDetail)}${q('🐾 Casa dos Pets',r.queues.pet,1,'pet')}${q('👑 Heróis',r.queues.hero,r.builders,'hero')}</div>
    <p>🧪 <strong>Laboratório no CV${r.th}:</strong> nível máximo do prédio é <strong>${r.lab.max||'—'}</strong> (você está no ${r.lab.lvl}). Tempo de pesquisas até maximizar tropas, feitiços e máquinas de cerco neste CV: <strong>${r.lab.researchSec>0?fmtLongDur(r.lab.researchSec)+' ('+Math.ceil(r.lab.researchSec/86400)+' dias), pronto ~'+labDate:'já está maximizado 🎉'}</strong>, com o laboratório sempre pesquisando e sem itens mágicos.</p>
    <h3>💰 Recursos que faltam</h3><p>${esc(costText(r.costs))}</p>
    ${r.evolving.length?`<h3>⏳ Evoluindo agora</h3>${r.evolving.map(e=>`<p><strong>${esc(e.name)}</strong> — pronto em ${fmtDur(e.sec)} <button class="btn ghost alarm-one" data-title="${esc(e.name)} pronto" data-sec="${e.sec}">⏰ Alarmar</button></p>`).join('')}`:''}
    <button class="btn" id="saveScan">💾 Salvar esta varredura</button>
    ${Object.entries(cats).map(([cat,rows])=>`<h3>${esc(catLabels[cat]||cat)}</h3><table><tr><th>Item</th><th>Nível</th><th>Falta</th><th>Custo</th></tr>${rows.map(row=>`<tr><td>${esc(row.name)}${row.want>1?' ×'+row.want:''}</td><td>${row.minLvl} → ${row.maxLvl}</td><td>${fmtDur(row.remainSec)}</td><td>${esc(costText(row.remainCost))}</td></tr>`).join('')}</table>`).join('')}
    <p>Fora da conta: Vila do Construtor e itens fora da tabela do jogo ${esc(D.game.gameBuild)} — sem inventar número.</p>
  </section>`;
}
function bindScanResult(root){
  const sel=root.querySelector('#buildersSel');
  if(sel)sel.addEventListener('change',()=>{
    const r=lastScan;if(!r)return;r.builders=Number(sel.value);
    const days=Math.max((r.queues.builder+r.queues.hero)/86400/r.builders,(r.queues.lab||0)/86400,(r.queues.pet||0)/86400);
    toast('Com '+r.builders+' construtores: '+fmtLongDur(days*86400)+' para maximizar');
  });
  root.querySelectorAll('.alarm-one').forEach(b=>b.addEventListener('click',()=>{
    const when=Date.now()+Number(b.dataset.sec)*1000;
    if(saveAlarm({id:Date.now().toString(36),title:b.dataset.title,kind:'construtor',when,repeat:'none'}))toast('⏰ Alarme programado neste aparelho!');
  }));
  const save=root.querySelector('#saveScan');
  if(save)save.addEventListener('click',()=>{
    const scans=store.get('scans',[]);
    scans.unshift({id:Date.now().toString(36),date:new Date().toLocaleString('pt-BR'),th:lastScan.th,pct:lastScan.pct,json:JSON.stringify(lastVillage)});
    store.set('scans',scans.slice(0,20));bump('savedScans',store.get('scans',[]).length,'set');toast('💾 Varredura salva neste aparelho!');render();
  });
}
function videoCard(v,badge){
  return `<div class="item"><img src="${esc(v.imageUrl)}" alt="" loading="lazy" onerror="this.remove()">
    ${badge||v.badge?`<span class="badge">${esc(badge||v.badge)}</span>`:''}${v.duration?`<span class="badge blue">${esc(v.duration)}</span>`:''}
    <h3>${esc(v.title)}</h3>${v.blurb?`<p>${esc(v.blurb)}</p>`:''}
    <button class="btn play-video" data-id="${esc(v.youtubeId)}" data-title="${esc(v.title)}">▶ Assistir aqui</button>
    <a class="btn sec" href="${esc(v.url)}" target="_blank" rel="noopener">Abrir no YouTube</a>
    <div class="player"></div></div>`;
}
function bindVideos(root){
  root.querySelectorAll('.play-video').forEach(b=>b.addEventListener('click',()=>{
    bump('videos',b.dataset.id,'addset');
    b.parentElement.querySelector('.player').innerHTML=`<iframe class="video" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.id)}?autoplay=1" title="${esc(b.dataset.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    b.remove();
  }));
}
/* ---------- abas ---------- */
const views={};
views.varredura=()=>{
  const scans=store.get('scans',[]);
  return `<section class="card"><h2>Varra sua vila em 4 passos</h2>
  <p>Sendo honesto: <strong>tag sozinha não varre</strong> — a Supercell não libera construções, muros e armadilhas pela tag (a API exige chave). A varredura usa o <strong>JSON exportado pelo próprio jogo</strong>, sem login e sem senha, e a análise acontece <strong>só no seu aparelho</strong>.</p>
  <ol><li>No jogo: <strong>Configurações</strong></li><li><strong>Mais configurações</strong></li><li><strong>Exportar dados</strong></li><li><strong>Copiar</strong> e colar aqui embaixo</li></ol>
  <textarea id="json" placeholder='Cole aqui o JSON da vila, ex.: {"buildings":[...]}' aria-label="JSON da vila"></textarea>
  <button class="btn" id="pasteScan">📋 Colar e varrer</button>
  <button class="btn sec" id="doScan">🔍 Fazer varredura</button>
  <button class="btn ghost" id="demoScan">🧪 Testar com uma vila de exemplo</button>
  <div id="scanOut"></div></section>
  ${scans.length?`<section class="card"><h2>💾 Varreduras salvas neste aparelho</h2>${scans.map(s=>`<p><strong>CV${s.th} · ${s.pct}%</strong> — ${esc(s.date)} <button class="btn ghost reopen-scan" data-id="${s.id}">Reabrir</button> <button class="btn ghost delete-scan" data-id="${s.id}">Apagar</button></p>`).join('')}</section>`:''}
  <section class="card"><p class="kicker">achou um amigo novo?</p><h2>Veja a vila do seu amigo</h2>
  <p>Isto <strong>não é varredura</strong>: é só visitar o perfil oficial do amigo pela tag dele.</p>
  <input id="friendTag" placeholder="Tag do amigo, ex.: #2PP0GL9Q" aria-label="Tag do amigo">
  <button class="btn" id="friendGo">🤝 Conferir tag e visitar</button><p id="friendMsg"></p></section>
  <section class="card"><p class="kicker">direto do canal @Bartolomeu_Paulo</p><h2>Como atacar</h2>
  <div class="grid2">${D.cat.attackVideos.map(v=>videoCard(v,'CV'+v.townHall)).join('')}</div>
  <p><a href="https://www.youtube.com/@Bartolomeu_Paulo/search?query=Clash" target="_blank" rel="noopener">Buscar mais Clash no canal</a></p></section>
  <section class="card"><p class="kicker">antes de atacar, calcula</p><h2>🎯 Calculadora de guerra</h2>
  <label>Meu CV<select id="warMe">${[13,14,15,16,17,18,19].map(n=>`<option>${n}</option>`).join('')}</select></label>
  <label>CV inimigo<select id="warEnemy">${[13,14,15,16,17,18,19].map(n=>`<option${n===15?' selected':''}>${n}</option>`).join('')}</select></label>
  <button class="btn" id="warGo">Calcular</button><div id="warOut"></div></section>`;
};
function bindVarredura(root){
  const run=(txt,isDemo)=>{
    let v;try{v=JSON.parse(txt)}catch(e){toast('JSON inválido: confira se copiou do { inicial ao } final.');return}
    if(!v||typeof v!=='object'||!Array.isArray(v.buildings)){toast('Esse JSON não parece o da vila (faltou "buildings").');return}
    root.querySelector('#scanOut').innerHTML=renderScanResult(v,isDemo);
    bindScanResult(root);root.querySelector('#scanResult').scrollIntoView({behavior:'smooth'});
  };
  root.querySelector('#doScan').addEventListener('click',()=>run(root.querySelector('#json').value.trim(),false));
  root.querySelector('#pasteScan').addEventListener('click',async()=>{
    try{const t=await navigator.clipboard.readText();root.querySelector('#json').value=t;run(t,false)}
    catch(e){toast('Não consegui ler a área de transferência — cole manualmente na caixa.')}
  });
  root.querySelector('#demoScan').addEventListener('click',()=>run(JSON.stringify(D.game.demoVillage),true));
  root.querySelectorAll('.reopen-scan').forEach(b=>b.addEventListener('click',()=>{
    const s=store.get('scans',[]).find(x=>x.id===b.dataset.id);if(s){root.querySelector('#json').value=s.json;run(s.json,false)}
  }));
  root.querySelectorAll('.delete-scan').forEach(b=>b.addEventListener('click',()=>{
    store.set('scans',store.get('scans',[]).filter(x=>x.id!==b.dataset.id));toast('Varredura apagada.');render(true);
  }));
  root.querySelector('#friendGo').addEventListener('click',async()=>{
    const raw=root.querySelector('#friendTag').value.trim().toUpperCase().replace(/^#/,'');
    const msg=root.querySelector('#friendMsg');
    if(!/^[0289PYLQGRJCUV]{3,}$/.test(raw)){msg.textContent='Tag inválida: ela só usa 0 2 8 9 P Y L Q G R J C U V. Confira e tente de novo.';return}
    bump('friend');await copyText('#'+raw,'✅ Tag #'+raw+' copiada!');
    msg.innerHTML=`Tag válida: <strong>#${esc(raw)}</strong>. <a href="https://link.clashofclans.com/pt?action=OpenPlayerProfile&tag=${encodeURIComponent(raw)}" target="_blank" rel="noopener">Abrir perfil oficial no jogo</a>`;
  });
  root.querySelector('#warGo').addEventListener('click',()=>{
    const me=Number(root.querySelector('#warMe').value),en=Number(root.querySelector('#warEnemy').value);
    bump('war');
    const verdict=me>en?'✅ Ataque favorável — seu CV está acima, vai pra cima!':me===en?'⚔️ Duelo de igual para igual — estratégia decide.':'🔥 Ataque de baixo para cima — difícil, mas 2 estrelas valem ouro.';
    const v=D.cat.attackVideos.find(x=>x.townHall===en);
    root.querySelector('#warOut').innerHTML=`<p><strong>CV${me} × CV${en}:</strong> ${verdict}</p>${v?videoCard(v,'Ataque contra CV'+en):''}`;
    bindVideos(root);
  });
  bindVideos(root);
}
views.trofeus=()=>{
  const unlocked=new Set(store.get('unlocked',[]));
  const pts=D.trophies.filter(t=>unlocked.has(t.id)).reduce((a,t)=>a+t.points,0);
  const th=D.cat.trophiesMeta.levelThresholds;let level=1;th.forEach((v,i)=>{if(pts>=v)level=i+1});
  const st=streak();
  const next=D.trophies.filter(t=>!unlocked.has(t.id)&&!t.hidden).slice(0,6);
  const profile=store.get('profile',{});
  return `<section class="card"><h2>🏆 Troféus da Vila</h2>
  <p>Bronze, prata, ouro e a platina de fechar tudo — com troféus ocultos no meio do caminho e um som próprio para cada nível. Seu progresso fica salvo <strong>neste aparelho</strong>.</p>
  <div class="big">Nível ${level} · ${pts} pts</div>
  <p><strong>${unlocked.size} de 40 troféus</strong> · sequência atual: <strong>${st.cur} dia(s)</strong> · recorde: ${st.best} dia(s)</p>
  <div class="progress"><i style="width:${unlocked.size/40*100}%"></i></div>
  <label>Som ao desbloquear<select id="soundOn"><option value="1"${store.get('soundOn',true)?' selected':''}>Ligado</option><option value="0"${!store.get('soundOn',true)?' selected':''}>Desligado</option></select></label>
  <label>Volume<select id="soundVol">${['baixo','medio','alto'].map(v=>`<option${store.get('soundVol','medio')===v?' selected':''}>${v}</option>`).join('')}</select></label>
  <p>No iPhone, o modo silencioso pode abafar o som.</p>
  ${next.length?`<h3>🎯 Próximos troféus</h3>${next.map(t=>`<p>${t.icon} <strong>${esc(t.name)}</strong> — ${esc(t.description)} (${metricValue(t.metric)}/${t.target} ${esc(t.unit)})</p>`).join('')}`:'<p>🏆 Tudo desbloqueado. Platina da Vila!</p>'}
  <div class="filters" id="trophyFilters">${[['todos','Todos'],['desbloqueados','Desbloqueados'],['faltam','Faltam'],['ocultos','Ocultos']].map(([k,l],i)=>`<button data-f="${k}" class="${i===0?'on':''}">${l}</button>`).join('')}</div>
  <div class="grid2" id="trophyGrid"></div></section>
  <section class="card"><h2>✅ Mural Central de reviews</h2>
  <p>Ainda nenhuma vila no mural — as reviews são registradas pelo dono depois do review feito. Quer a sua aqui? Peça o review na aba ❤️ Apoiar.</p>
  <h3>Sua vila no mural</h3>
  <form id="profileForm"><label>Nome da vila<input name="name" value="${esc(profile.name||'')}" placeholder="Nome da sua vila"></label>
  <label>Tag (opcional)<input name="tag" value="${esc(profile.tag||'')}" placeholder="#2PP0GL9Q"></label>
  <button class="btn" type="submit">Salvar neste aparelho</button></form>
  <p id="profileMsg">${profile.name?'✅ Salvo: '+esc(profile.name)+(profile.tag?' · '+esc(profile.tag):''):''}</p></section>`;
};
function bindTrofeus(root){
  const unlocked=new Set(store.get('unlocked',[]));
  const draw=f=>{
    const list=D.trophies.filter(t=>f==='todos'?true:f==='desbloqueados'?unlocked.has(t.id):f==='faltam'?!unlocked.has(t.id):t.hidden);
    root.querySelector('#trophyGrid').innerHTML=list.map(t=>{
      const has=unlocked.has(t.id);const hide=t.hidden&&!has;
      return `<div class="item trophy${has?'':' locked-t'}"><span class="badge ${t.tier==='ouro'||t.tier==='platina'?'gold':'blue'}">${esc(D.cat.trophiesMeta.tierLabels[t.tier])} · ${t.points} pts</span>
      <h3>${hide?'❓ Troféu oculto':t.icon+' '+esc(t.name)}</h3>
      <p>${hide?'Conquista rara — descubra jogando.':esc(t.description)}</p>
      <p>${has?'✅ Desbloqueado':metricValue(t.metric)+'/'+t.target+' '+esc(t.unit)} · ${esc(t.group)}</p></div>`;
    }).join('')||'<p>Nenhum troféu aqui ainda.</p>';
  };
  draw('todos');
  root.querySelectorAll('#trophyFilters button').forEach(b=>b.addEventListener('click',()=>{
    root.querySelectorAll('#trophyFilters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');draw(b.dataset.f);
  }));
  root.querySelector('#soundOn').addEventListener('change',e=>{store.set('soundOn',e.target.value==='1');toast('Preferência de som salva.')});
  root.querySelector('#soundVol').addEventListener('change',e=>{store.set('soundVol',e.target.value);sound('ouro')});
  root.querySelector('#profileForm').addEventListener('submit',e=>{
    e.preventDefault();const fd=new FormData(e.target);
    const p={name:String(fd.get('name')).trim(),tag:String(fd.get('tag')).trim().toUpperCase()};
    store.set('profile',p);root.querySelector('#profileMsg').textContent='✅ Salvo neste aparelho: '+p.name+(p.tag?' · '+p.tag:'');
    toast('✅ Vila salva neste aparelho!');
  });
}
views.alarmes=()=>{
  const list=alarms().slice().sort((a,b)=>a.when-b.when);
  return `<section class="card"><h2>⏰ Alarmes da vila</h2>
  <p>Despertadores discretos guardados <strong>neste aparelho</strong> (máx. 60): construtor, laboratório, herói, guerra e skin voltando no dia 15. Com o app aberto eles tocam aqui; para avisar com o app fechado, baixe o arquivo de calendário (.ics). Sem promessa de push.</p>
  <button class="btn sec" id="notifBtn">🔔 Permitir notificações do navegador</button>
  ${alarmFormHTML('construtor','','')}
  <h3>Meus alarmes (${list.length})</h3>
  ${list.length?list.map(a=>`<p><strong>${esc(a.title)}</strong> — ${new Date(a.when).toLocaleString('pt-BR')}${a.repeat!=='none'?' · repete':''}${a.fired?' · já tocou':''}
    <button class="btn ghost ics-one" data-id="${a.id}">📅 .ics</button>
    <button class="btn ghost del-alarm" data-id="${a.id}">Apagar</button></p>`).join(''):'<p>Nenhum alarme ainda. Programe o primeiro aí em cima e desbloqueie o troféu Pontual ⏰</p>'}
  </section>`;
};
function bindAlarmes(root){
  bindAlarmForms(root);
  root.querySelector('#notifBtn').addEventListener('click',async()=>{
    if(!('Notification' in window)){toast('Este navegador não suporta notificações.');return}
    const p=await Notification.requestPermission();toast(p==='granted'?'🔔 Notificações permitidas!':'Notificações não permitidas — os alarmes tocam com o app aberto.');
  });
  root.querySelectorAll('.del-alarm').forEach(b=>b.addEventListener('click',()=>{
    store.set('alarms',alarms().filter(a=>a.id!==b.dataset.id));render(true);
  }));
  root.querySelectorAll('.ics-one').forEach(b=>b.addEventListener('click',()=>{
    const a=alarms().find(x=>x.id===b.dataset.id);if(a)icsFor(a);
  }));
}
let heroCV=19;
views.herois=()=>{
  const heroes=D.cat.heroes||D.heroes||[];
  return `<section class="card"><h2>Heróis por Centro de Vila</h2>
  <p>Nenhum herói no CV1, CV2 e CV3. O primeiro é o Rei Bárbaro, no CV4.</p>
  <label>Centro de Vila<select id="heroCV">${Array.from({length:19},(_,i)=>i+1).map(n=>`<option${n===heroCV?' selected':''}>${n}</option>`).join('')}</select></label>
  <div id="heroOut"></div></section>`;
};
function bindHerois(root){
  const heroes=D.cat.heroes||D.heroes||[];
  const draw=()=>{
    const cv=heroCV;
    let note='';
    if(cv<=3)note='<p><strong>CV'+cv+': nenhum herói ainda.</strong> O Rei Bárbaro chega no CV4.</p>';
    else if(cv<=6)note='<p>No CV'+cv+' é só o Rei Bárbaro nível 1 — ele começa a evoluir a partir do CV7.</p>';
    root.querySelector('#heroOut').innerHTML=note+`<div class="grid2">${heroes.map(h=>{
      const max=(h.maxLevelByTownHall.find(x=>x.townHall===cv)||{}).maxLevel||0;
      const topo=Math.max(...h.maxLevelByTownHall.map(x=>x.maxLevel),1);
      const grafico='<div class="grafico" hidden><p><strong>Nível máximo por Centro de Vila</strong></p>'+h.maxLevelByTownHall.filter(x=>x.maxLevel>0).map(x=>'<div class="barra-linha"><span>CV'+x.townHall+'</span><div class="barra"><i style="width:'+Math.round(x.maxLevel/topo*100)+'%;background:'+esc(h.color)+'"></i></div><b>'+x.maxLevel+'</b></div>').join('')+'</div>';
      return `<div class="item heroi-card" role="button" tabindex="0" aria-expanded="false"><img class="contain" src="${esc(h.imageUrl)}" alt="${esc(h.name)}" loading="lazy" onerror="this.remove()">
      <span class="badge" style="background:${esc(h.color)};color:#111">chega no CV${h.unlockTownHall}</span>
      <h3>${esc(h.name)}</h3><p>${max>0?'Nível máximo no CV'+cv+': <strong>'+max+'</strong>':'Ainda não chegou no CV'+cv+' — libera no CV'+h.unlockTownHall+'.'}</p><p class="dica">Toque para ver o gráfico 📊</p>${grafico}</div>`;
    }).join('')}</div>`;
    root.querySelectorAll('.heroi-card').forEach(c=>{const abre=()=>{const g=c.querySelector('.grafico');g.hidden=!g.hidden;c.setAttribute('aria-expanded',String(!g.hidden));const dica=c.querySelector('.dica');if(dica)dica.textContent=g.hidden?'Toque para ver o gráfico 📊':'Toque para fechar o gráfico'};c.addEventListener('click',abre);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();abre()}})});
    bump('heroes',heroes.length,'set');
  };
  draw();
  root.querySelector('#heroCV').addEventListener('change',e=>{heroCV=Number(e.target.value);draw()});
}
let layoutCV='todos',layoutType='todos';
views.vila=()=>{
  const copies=store.get('layoutCopies',{});
  const ranked=D.layouts.map(l=>({...l,copies:copies[l.id]||0})).sort((a,b)=>b.copies-a.copies).filter(l=>l.copies>0).slice(0,5);
  return `<section class="card"><p class="kicker">viu, gostou, copiou</p><h2>Layouts prontos</h2>
  <p>Escolha seu Centro de Vila, toque na foto da vila e copie o código. São <strong>${D.layouts.length} layouts</strong> (guerra e farm, CV13–CV19). O código copia o desenho, não as construções — você precisa ter as defesas do seu CV.</p>
  <ol><li>Escolha o CV e o tipo</li><li>Copie o código ou abra no jogo</li><li>Confirme no jogo e salve como base</li></ol>
  <div class="filters" id="layoutCVs">${['todos',13,14,15,16,17,18,19].map(n=>`<button data-cv="${n}" class="${String(layoutCV)===String(n)?'on':''}">${n==='todos'?'Todos':'CV'+n}</button>`).join('')}</div>
  <div class="filters" id="layoutTypes">${[['todos','Todos'],['guerra','⚔️ Guerra'],['farm','🌾 Farm']].map(([k,l])=>`<button data-t="${k}" class="${layoutType===k?'on':''}">${l}</button>`).join('')}</div>
  <p id="layoutCount"></p><div class="grid2" id="layoutGrid"></div></section>
  <section class="card"><h2>⭐ Layouts mais utilizados</h2>
  <p>Ranking das cópias feitas <strong>neste aparelho</strong> (no site público, sem servidor, cada aparelho tem o seu ranking).</p>
  ${ranked.length?ranked.map((l,i)=>`<p>${i===0?'★ <strong>Top 1 geral</strong> — ':''}<strong>CV${l.townHall} · ${esc(l.title)}</strong> — ${l.copies} cópia(s) neste aparelho</p>`).join(''):'<p>Nenhuma cópia ainda neste aparelho. Copie um layout aí em cima e o ranking nasce aqui.</p>'}
  </section>
  <section class="card locked"><h2>🔒 Montar meu próprio layout</h2>
  <span class="badge gold">Em desenvolvimento futuro</span>
  <p>Essa parte ainda está em desenvolvimento e não dá para mexer por enquanto. Enquanto isso, use os layouts prontos acima: é só copiar o código e abrir no jogo.</p></section>`;
};
function bindVila(root){
  const draw=()=>{
    const list=D.layouts.filter(l=>(layoutCV==='todos'||l.townHall===Number(layoutCV))&&(layoutType==='todos'||l.type===layoutType));
    root.querySelector('#layoutCount').textContent=list.length+' layout(s) aqui.';
    root.querySelector('#layoutGrid').innerHTML=list.length?list.map(l=>`
      <div class="item"><img src="${esc(l.imageUrl)}" alt="Foto do layout CV${l.townHall} ${esc(l.title)}" loading="lazy" onerror="this.remove()">
      <span class="badge">CV${l.townHall}</span><span class="badge ${l.type==='guerra'?'blue':'green'}">${l.type==='guerra'?'⚔️ Guerra':'🌾 Farm'}</span>
      <h3>${esc(l.title)}</h3><p>${esc(l.description)}</p>
      <button class="btn copy-layout" data-id="${l.id}">📋 Copiar código</button>
      <a class="btn sec open-layout" data-id="${l.id}" href="${esc(l.copyLink)}" target="_blank" rel="noopener">🎮 Abrir no jogo</a></div>`).join('')
      :'<p>Não inventamos código: ainda não há layout '+(layoutType==='farm'?'de farm':'')+' conferido para esse CV. Volte em breve.</p>';
    const register=id=>{
      const l=D.layouts.find(x=>x.id===id);if(!l)return;
      const copies=store.get('layoutCopies',{});copies[id]=(copies[id]||0)+1;store.set('layoutCopies',copies);
      bump('layouts',id,'addset');bump('layoutCvs',l.townHall,'addset');bump('layoutTypes',l.type,'addset');
    };
    root.querySelectorAll('.copy-layout').forEach(b=>b.addEventListener('click',async()=>{
      const l=D.layouts.find(x=>x.id===b.dataset.id);register(l.id);
      await copyText(decodeURIComponent(l.copyCode),'✅ Código do layout CV'+l.townHall+' copiado!');
    }));
    root.querySelectorAll('.open-layout').forEach(a=>a.addEventListener('click',()=>register(a.dataset.id)));
  };
  draw();
  root.querySelectorAll('#layoutCVs button').forEach(b=>b.addEventListener('click',()=>{layoutCV=b.dataset.cv;render(true)}));
  root.querySelectorAll('#layoutTypes button').forEach(b=>b.addEventListener('click',()=>{layoutType=b.dataset.t;render(true)}));
}
let skinState={q:'',hero:'todos',filter:'todas',sort:'cedo',page:1};
function skinReturn(s){return s.estimatedReturnDate?new Date(s.estimatedReturnDate+'T12:00:00'):null}
views.skins=()=>{
  const heroes=[['todos','Todos'],['BK','Rei Bárbaro'],['AQ','Rainha Arqueira'],['MP','Príncipe Servo'],['GW','Grande Guardião'],['RC','Campeã Real'],['DD','Duque Dragão']];
  return `<section class="card"><p class="kicker">roupinha dos heróis</p><h2>Skins</h2>
  <p><strong>${D.skins.length} skins lançadas até hoje.</strong> Volta estimada: <strong>1 ano depois do lançamento, no dia 15</strong> daquele mês. Exclusivas de colaboração não voltam. As Majestic dos 6 heróis são <strong>grátis no Hall de Evolução, para todo mundo</strong>.</p>
  <p>Base conferida em ${esc(D.cat.app.skinsUpdated)}.</p>
  <input id="skinSearch" placeholder="Buscar skin ou herói (ex.: gladiador, rainha)…" value="${esc(skinState.q)}" aria-label="Buscar skin">
  <p><strong>Toque num herói para ver todas as skins dele:</strong></p>
  <div class="hero-faces" id="skinHeroes"><button data-h="todos" class="hero-face ${skinState.hero==='todos'?'on':''}"><span class="hero-face-emoji">👑</span>Todos<br><small>${D.skins.length} skins</small></button>${(D.heroes||[]).map(h=>`<button data-h="${esc(h.code)}" class="hero-face ${skinState.hero===h.code?'on':''}"><img src="${esc(h.imageUrl)}" alt="${esc(h.name)}" onerror="this.remove()">${esc(h.name)}<br><small>${D.skins.filter(s=>s.hero===h.code).length} skins</small></button>`).join('')}</div>
  <div class="filters" id="skinFilters">${D.cat.skinsMeta.filters.map(f=>`<button data-f="${f.key}" class="${skinState.filter===f.key?'on':''}">${esc(f.label)}</button>`).join('')}</div>
  <label>Ordenar pela volta<select id="skinSort"><option value="cedo"${skinState.sort==='cedo'?' selected':''}>Volta mais cedo</option><option value="tarde"${skinState.sort==='tarde'?' selected':''}>Volta mais tarde</option></select></label>
  <div id="skinSoon"></div><p id="skinCount"></p><div class="grid" id="skinGrid"></div>
  <button class="btn" id="skinMore">Mostrar mais skins</button></section>`;
};
function bindSkins(root){
  const now=new Date();
  const soon=D.skins.filter(s=>{const r=skinReturn(s);return s.exclusive===0&&r&&(r-now)/86400000>=0&&(r-now)/86400000<=75}).sort((a,b)=>skinReturn(a)-skinReturn(b));
  root.querySelector('#skinSoon').innerHTML=soon.length?`<h3>🔜 Voltando em breve</h3>${soon.slice(0,8).map(s=>`<p><strong>${esc(s.name)}</strong> (${esc(s.heroName)}) — volta estimada em ${skinReturn(s).toLocaleDateString('pt-BR')}</p>`).join('')}`:'';
  const filtered=()=>{
    let list=D.skins.filter(s=>{
      if(skinState.hero!=='todos'&&s.hero!==skinState.hero)return false;
      if(skinState.q&&!norm(s.name+' '+s.heroName).includes(norm(skinState.q)))return false;
      const r=skinReturn(s);
      if(skinState.filter==='voltando')return s.exclusive===0&&r&&(r-now)/86400000>=0&&(r-now)/86400000<=75;
      if(skinState.filter==='na-loja')return s.exclusive===0&&r&&r<now;
      if(skinState.filter==='gold')return s.goldPass;
      if(skinState.filter==='nunca')return s.exclusive===1||s.exclusive===2;
      return true;
    });
    list.sort((a,b)=>{const ra=skinReturn(a)||new Date('2999-01-01'),rb=skinReturn(b)||new Date('2999-01-01');return skinState.sort==='cedo'?ra-rb:rb-ra});
    return list;
  };
  const draw=()=>{
    const list=filtered();const shown=list.slice(0,skinState.page*36);
    root.querySelector('#skinCount').textContent='Mostrando '+shown.length+' de '+list.length+' skins.';
    root.querySelector('#skinGrid').innerHTML=shown.map(s=>`
      <div class="item"><img class="contain" src="${esc(s.imageUrl)}" alt="${esc(s.name)}" loading="lazy" onerror="this.remove()">
      <h3>${esc(s.name)}</h3><p>${esc(s.heroName)} · ${esc(s.launchMonth)}</p>
      ${s.goldPass?'<span class="badge gold">Gold Pass</span>':''}
      ${s.exclusive===3?'<span class="badge green">Hall de Evolução — grátis para todos</span>':s.exclusive===1?'<span class="badge">Exclusiva — não volta</span>':s.exclusive===2?'<span class="badge blue">Sem volta anunciada</span>':skinReturn(s)<new Date()?'<span class="badge green">Já voltou — confira na loja</span>':'<span class="badge blue">Volta est. '+skinReturn(s).toLocaleDateString('pt-BR')+'</span>'}
      <button class="btn ghost skin-preview" data-name="${esc(s.name)}">👕 Ver grande</button></div>`).join('')||'<p>Nenhuma skin encontrada com esse filtro.</p>';
    root.querySelector('#skinMore').style.display=shown.length<list.length?'':'none';
    root.querySelectorAll('.skin-preview').forEach(b=>b.addEventListener('click',()=>{
      const s=D.skins.find(x=>x.name===b.dataset.name);bump('skins',s.name,'addset');
      const modal=$('#modal');modal.hidden=false;
      modal.innerHTML=`<div class="box"><img src="${esc(s.imageUrl)}" alt="${esc(s.name)}" onerror="this.remove()">
      <h3>${esc(s.name)}</h3><p>${esc(s.heroName)} · lançamento ${esc(s.launchMonth)}${s.goldPass?' · Gold Pass':''}</p>
      <p>${s.exclusive===3?'Grátis no Hall de Evolução, para todo mundo.':s.exclusive===0?(skinReturn(s)<new Date()?'Já voltou em '+skinReturn(s).toLocaleDateString('pt-BR')+' — confira na loja do jogo.':'Volta estimada em '+skinReturn(s).toLocaleDateString('pt-BR')+' (regra de 1 ano, dia 15).'):'Sem volta anunciada / exclusiva.'}</p>
      ${s.exclusive===0&&skinReturn(s)>=new Date()?`<button class="btn skin-alarm" data-name="${esc(s.name)}" data-date="${s.estimatedReturnDate}">⏰ Alarmar a volta</button>`:''}
      <button class="btn sec" id="modalClose">Fechar</button></div>`;
      modal.querySelector('#modalClose').addEventListener('click',()=>{modal.hidden=true;modal.innerHTML=''});
      modal.addEventListener('click',e=>{if(e.target===modal){modal.hidden=true;modal.innerHTML=''}});
      bindSkinAlarms(modal);
    }));
  };
  const bindSkinAlarms=r=>r.querySelectorAll('.skin-alarm').forEach(b=>b.addEventListener('click',()=>{
    const when=new Date(b.dataset.date+'T10:00:00').getTime();
    if(saveAlarm({id:Date.now().toString(36),title:'Skin voltando: '+b.dataset.name,kind:'skin',when,repeat:'none'})){
      toast('⏰ Alarme da skin programado neste aparelho!');
      if(confirm('Baixar também o arquivo de calendário (.ics)?'))icsFor(alarms().slice(-1)[0]);
    }
  }));
  draw();bindSkinAlarms(root);
  root.querySelector('#skinSearch').addEventListener('input',e=>{skinState.q=e.target.value;skinState.page=1;draw()});
  root.querySelectorAll('#skinHeroes button').forEach(b=>b.addEventListener('click',()=>{skinState.hero=b.dataset.h;skinState.page=1;render(true)}));
  root.querySelectorAll('#skinFilters button').forEach(b=>b.addEventListener('click',()=>{skinState.filter=b.dataset.f;skinState.page=1;render(true)}));
  root.querySelector('#skinSort').addEventListener('change',e=>{skinState.sort=e.target.value;skinState.page=1;draw()});
  root.querySelector('#skinMore').addEventListener('click',()=>{skinState.page++;draw()});
}
views.evolucao=()=>{
  const e=D.cat.evolutionVideos;
  return `<section class="card"><p class="kicker">${esc(e.kicker)}</p><h2>${esc(e.title)}</h2><p>${esc(e.intro)}</p>
  <div class="grid2">${videoCard(e.featured)}</div>
  <h3>Ataque de cada CV, do 13 ao 19</h3>
  <div class="grid2">${D.cat.attackVideos.map(v=>videoCard(v,'CV'+v.townHall)).join('')}${videoCard(e.extra)}</div>
  <p><a href="${esc(e.channelSearchUrl)}" target="_blank" rel="noopener">Buscar Clash no canal @Bartolomeu_Paulo</a></p></section>`;
};
views.alem=()=>{
  const e=D.cat.relatedVideos;
  return `<section class="card"><p class="kicker">${esc(e.kicker)}</p><h2>${esc(e.title)}</h2><p>${esc(e.intro)}</p>
  <div class="grid2">${videoCard(e.featured)}</div>
  <h3>Para assistir depois</h3>
  <div class="grid2">${e.videos.map(v=>videoCard(v)).join('')}</div>
  <p><a href="${esc(e.channelUrl)}" target="_blank" rel="noopener">Canal @Bartolomeu_Paulo no YouTube</a></p></section>`;
};
views.jogos=()=>{
  const g=D.cat.supercellGames;
  const card=(game,featured)=>`<div class="item"><span class="badge" style="background:${esc(game.color)};color:#111">${featured?'⭐ Destaque':'Supercell'}</span>
    <h3>${esc(game.name)}</h3><p>${esc(game.tagline)}</p>
    <a class="btn store-link" href="${esc(game.appStore)}" target="_blank" rel="noopener">🍎 App Store</a>
    <a class="btn sec store-link" href="${esc(game.googlePlay)}" target="_blank" rel="noopener">▶ Google Play</a></div>`;
  return `<section class="card"><p class="kicker">direto das lojas oficiais</p><h2>Jogos da Supercell</h2>
  <p>Baixe só pelos links oficiais (App Store e Google Play, Supercell Oy). Grátis, com compras dentro do jogo.</p>
  <div class="grid2">${card(g.featured,true)}${g.games.map(x=>card(x,false)).join('')}</div></section>
  <section class="card"><h2>📱 Instalar este app na tela inicial</h2>
  <p>Este site é instalável, sem baixar nada de loja:</p>
  <ol><li><strong>iPhone (Safari):</strong> toque em Compartilhar → <strong>Adicionar à Tela de Início</strong></li>
  <li><strong>Android (Chrome):</strong> menu ⋮ → <strong>Instalar aplicativo</strong> ou Adicionar à tela inicial</li></ol>
  <p>Depois é só abrir pelo ícone, como qualquer aplicativo.</p></section>`;
};
function bindJogos(root){
  root.querySelectorAll('.store-link').forEach(a=>a.addEventListener('click',()=>bump('supercell')));
}
views.apoiar=()=>{
  const s=D.cat.support;const pix=s.pixKey.replace(/10@/, '<span class="dez">10</span>@');
  return `<section class="card"><p class="kicker">${esc(s.kicker)}</p><h2>❤️ ${esc(s.title)}</h2>
  <p>${esc(s.intro)}</p>
  <p>Vilas apoiadoras: <strong>0</strong> — marcas da régua: ${s.milestones.join(' · ')}</p>
  <div class="progress"><i style="width:0%"></i></div>
  <div class="grid2">${s.tiers.map(t=>`<div class="item">${t.tier==='lenda'?'<img class="contain" src="assets/marca.png?v=15" alt="Guardião da BR VIRTUAL 10">':''}<h3>${t.icon} ${esc(t.name)}${t.tier==='lenda'?' 👑':''}</h3><p>${esc(t.description)}</p></div>`).join('')}</div>
  <div class="item"><h3>🎁 ${esc(s.helpTitle)}</h3><p>${esc(s.helpText)}</p></div>
  <p>${esc(s.minimumText)}</p>
  <p>Apoio <strong>a partir de R$ ${s.minimumBrl}</strong> via Pix. A chave Pix é o e-mail:</p>
  <div class="pix">${pix}</div>
  <p><strong>${esc(s.pixKeyNote)}.</strong></p>
  <button class="btn" id="copyPix">📋 Copiar chave Pix (e-mail)</button>
  <a class="btn sec" href="mailto:${esc(s.pixKey)}?subject=${encodeURIComponent('Quero apoiar a Varredura da Vila — Clash of Clans')}&body=${encodeURIComponent('Olá! Apoiei a Varredura da Vila — Clash of Clans. Nome da minha vila: ')}">❤️ Quero apoiar</a>
  <p id="pixMsg" aria-live="polite"></p>
  ${s.notes.map(n=>`<p>${esc(n)}</p>`).join('')}</section>
  <section class="card"><h2>🏰 Vilas apoiadoras</h2>
  <p>O mural ainda está vazio — seja a primeira vila aqui. O nome só entra com a sua permissão.</p>
  <h3>✅ Review da sua vila</h3>
  <p>Conquista rara: vilas que ganham review entram no Mural Central. Peça pelo e-mail <a href="mailto:${esc(s.pixKey)}?subject=${encodeURIComponent('Pedido de review da minha vila')}">${esc(s.pixKey)}</a> — sem garantia de prazo, é feito com calma.</p>
  <h3>🛒 Supercell Store oficial</h3>
  <p>Compre direto da fonte, com os bônus da própria Supercell: <a class="store-link" href="${esc(s.supercellStoreUrl)}" target="_blank" rel="noopener">store.supercell.com</a> · <a href="${esc(s.supercellStoreHelpUrl)}" target="_blank" rel="noopener">como funciona</a></p></section>`;
};
function bindApoiar(root){
  root.querySelector('#copyPix').addEventListener('click',async()=>{
    const ok=await copyText(D.cat.support.pixKey,'✅ Chave Pix copiada. Confira o 10 no final!');
    root.querySelector('#pixMsg').textContent=ok?'✅ Copiada! Confira: no final é o número 10.':'Copie manualmente: '+D.cat.support.pixKey;
  });
  root.querySelectorAll('.store-link').forEach(a=>a.addEventListener('click',()=>bump('supercell')));
}
views.sobre=()=>{
  const a=D.cat.about;const cookies=store.get('cookies',null);
  return `<section class="card"><h2>Sobre o aplicativo</h2>
  <p><strong>Varredura da Vila — Clash of Clans</strong> é o aplicativo de fã da <strong>BR VIRTUAL 10</strong> para Clash of Clans: varredura pelo JSON do jogo com dias e recursos para maximizar do CV1 ao CV19, troféus com sons e Mural Central, alarmes discretos, heróis por CV, ${D.layouts.length} layouts prontos com copiar código, ${D.skins.length} skins com volta estimada, vídeos de evolução e de ataque do canal @Bartolomeu_Paulo, calculadora de guerra, visita à vila do amigo pela tag e os jogos oficiais da Supercell.</p>
  <p><strong>Versão:</strong> ${esc(D.cat.app.version)}<br><strong>Produção:</strong> ${esc(a.production)}<br>
  <strong>Contato:</strong> <a href="mailto:${esc(a.contactEmail)}">${esc(a.contactEmail)}</a><br>${esc(a.evolutionTable)}</p>
  <p>${esc(a.safety)}</p>
  <p>${esc(D.cat.app.credits.brecho)}<br>${esc(D.cat.app.credits.supercell)}</p></section>
  <section class="card"><h2>🍪 Cookies neste aparelho</h2>
  <p>Este site guarda suas preferências, troféus, alarmes e varreduras salvas <strong>só neste aparelho</strong> (armazenamento local do navegador). Nada é enviado para servidor, não há rastreadores nem cookies de terceiros. Aceitar libera notificações de alarme; recusar não bloqueia o uso básico.</p>
  <p id="cookieMsg">${cookies==='accept'?'✅ Você aceitou. Obrigado!':cookies==='refuse'?'Você recusou — o básico continua funcionando.':'Ainda não escolheu.'}</p>
  <button class="btn" id="cookieAccept">Aceitar</button>
  <button class="btn sec" id="cookieRefuse">Recusar</button></section>`;
};
function bindSobre(root){
  root.querySelector('#cookieAccept').addEventListener('click',()=>{store.set('cookies','accept');toast('🍪 Aceito! Obrigado.');render()});
  root.querySelector('#cookieRefuse').addEventListener('click',()=>{store.set('cookies','refuse');toast('Recusado — o básico continua funcionando.');render()});
}

views.guerra=()=>`<section class="card"><p class="kicker">antes de atacar, calcula</p><h2>⚔️ Guerra</h2>
<p>Escolha o <strong>CV do inimigo</strong> e veja o vídeo de ataque do canal @Bartolomeu_Paulo para aquele CV. Sem exército inventado: quem ensina é o vídeo.</p>
<label>Meu CV<select id="warMe2">${[13,14,15,16,17,18,19].map(n=>`<option>${n}</option>`).join('')}</select></label>
<label>CV inimigo<select id="warEnemy2">${[13,14,15,16,17,18,19].map(n=>`<option${n===15?' selected':''}>${n}</option>`).join('')}</select></label>
<button class="btn" id="warGo2">⚔️ Ver como atacar</button><div id="warOut2"></div></section>
<section class="card"><h2>🎬 Como atacar, por CV</h2>
<div class="grid2">${D.cat.attackVideos.map(v=>videoCard(v,'CV'+v.townHall)).join('')}</div>
<p><a href="https://www.youtube.com/@Bartolomeu_Paulo/search?query=Clash" target="_blank" rel="noopener">Buscar mais Clash no canal</a></p></section>
<section class="card"><h2>🛡️ Layouts de guerra prontos</h2>
<p>Defesa forte para Guerra de Clãs, CV13–CV19, com copiar código na aba Layouts.</p>
<button class="btn" id="warLayouts">Ver layouts de guerra</button></section>`;
function bindGuerra(root){
  root.querySelector('#warGo2').addEventListener('click',()=>{
    const me=Number(root.querySelector('#warMe2').value),en=Number(root.querySelector('#warEnemy2').value);
    bump('war');
    const verdict=me>en?'✅ Ataque favorável — seu CV está acima, vai pra cima!':me===en?'⚔️ Duelo de igual para igual — estratégia decide.':'🔥 Ataque de baixo para cima — difícil, mas 2 estrelas valem ouro.';
    const v=D.cat.attackVideos.find(x=>x.townHall===en);
    root.querySelector('#warOut2').innerHTML=`<p><strong>CV${me} × CV${en}:</strong> ${verdict}</p>${v?videoCard(v,'Ataque contra CV'+en):'<p>Sem vídeo específico para esse CV ainda — veja os vídeos abaixo.</p>'}`;
    bindVideos(root);
  });
  root.querySelector('#warLayouts').addEventListener('click',()=>{layoutType='guerra';tab='vila';render()});
  bindVideos(root);
}

const binders={guerra:bindGuerra,varredura:bindVarredura,trofeus:bindTrofeus,alarmes:bindAlarmes,herois:bindHerois,vila:bindVila,skins:bindSkins,evolucao:bindVideos,alem:bindVideos,jogos:bindJogos,apoiar:bindApoiar,sobre:bindSobre};
function render(manter){
  const y=window.scrollY;
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
  const app=$('#app');app.innerHTML=views[tab]();
  if(binders[tab])binders[tab](app);
  bump('tabs',tab,'addset');
  if(manter){window.scrollTo({top:y});requestAnimationFrame(()=>window.scrollTo({top:y}))}
  else{const t=document.querySelector('#tabs');if(t)window.scrollTo({top:t.offsetTop,behavior:'smooth'})}
}
async function loadJSON(path){const r=await fetch(path);if(!r.ok)throw new Error(path);return r.json()}
async function boot(){
  try{
    const [layouts,skins,trophies,cat,game]=await Promise.all([
      loadJSON('data/layouts.json?v=15'),loadJSON('data/skins.json'),loadJSON('data/trophies.json'),
      loadJSON('data/catalogue.json?v=15'),loadJSON('data/gamedata.json?v=15')]);
    D.layouts=layouts.layouts||layouts;D.skins=skins.skins||skins;D.trophies=trophies.trophies||trophies;
    D.cat=cat.catalogue||cat;D.heroes=cat.heroes||D.cat.heroes;D.game=game;
    $('#versao').textContent='Versão '+D.cat.app.version+' · Tabela do jogo '+D.cat.app.gameBuild;
    const tabsAll=[...D.cat.tabs];const li=tabsAll.findIndex(t=>t.key==='vila');tabsAll.splice(li+1,0,{key:'guerra',label:'⚔️ Guerra'});$('#tabs').innerHTML=tabsAll.map(t=>`<button data-tab="${t.key}">${esc(t.label)}</button>`).join('');
    document.querySelectorAll('#tabs button').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;render()}));
    $('#heroStrip').innerHTML=(D.heroes||[]).map(h=>{
      const max=(h.maxLevelByTownHall.find(x=>x.townHall===19)||{}).maxLevel;
      return `<button class="hero-chip" data-hero="${esc(h.name)}" data-max="${max}"><img src="${esc(h.imageUrl)}" alt="" onerror="this.remove()">${esc(h.name)}<br>nível ${max} no CV19</button>`;
    }).join('');
    document.querySelectorAll('.hero-chip').forEach(b=>b.addEventListener('click',()=>{tab='herois';render();document.querySelector('#tabs').scrollIntoView({behavior:'smooth'});toast(b.dataset.hero+': nível máximo '+b.dataset.max+' no CV19')}));
    registerVisit();checkTrophies();checkAlarms();setInterval(checkAlarms,30000);
    render();
  }catch(e){
    $('#app').innerHTML='<section class="card"><h2>Ops…</h2><p>Não consegui carregar os dados do aplicativo. Confira a conexão e recarregue a página.</p></section>';
  }
  if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{})}
}
boot();
