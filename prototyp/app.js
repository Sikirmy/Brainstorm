{
const $=s=>document.querySelector(s), view=$('#view'), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ic=(n,l)=>`<svg class="i" viewBox="0 0 24 24" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}>${{
 feed:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M3 20h18M7 13l4-5 3 4 2-2 3 3"/>',map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',rec:'<path d="M12 3l7 17-7-4-7 4z"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
 heart:'<path d="M12 20S3 14.5 3 8.500A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.500C21 14.5 12 20 12 20z"/>',say:'<path d="M4 5h16v11H11l-5 4v-4H4z"/>',save:'<path d="M6 3h12v18l-6-5-6 5z"/>',next:'<path d="M9 5l7 7-7 7"/>',back:'<path d="M15 5l-7 7 7 7"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',
 play:'<path d="M8 5v14l11-7z"/>',star:'<path d="M12 3l2.7 5.9 6.300.7-4.7 4.3 1.3 6.300L12 17l-5.6 3.2 1.300-6.300L3 9.600l6.300-.7z"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',aim:'<circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',cam:'<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3.500"/>',pause:'<path d="M8 5v14M16 5v14"/>',ok:'<path d="M4 12l5 6L20 6"/>'}[n]}</svg>`;
const USERS={lena:['Lena Brandl','#b3372a'],jonas:['Jonas Wirth','#1f6fae'],mira:['Mira Kofler','#3b7a45'],tobi:['Tobi Egger','#7b4b94'],sepp:['Sepp Reiter','#8a5a12'],ich:['Du','#14191c']};
const T=id=>TOURS.find(t=>t.id===id);
const POSTS=[
 {id:'p1',u:'mira',tour:'neureuth',f:.3,ago:3,scene:'hut',cond:[['Hütte offen'],['Weg trocken']],text:'Abendsonne auf der Neureuth. Der Aufstieg ist trocken, Turnschuhe haben gereicht.',likes:48,c:[['tobi','Wie voll war es?'],['mira','Unter der Woche ganz entspannt.']]},
 {id:'p2',u:'lena',tour:'hirschberg',f:.46,ago:20,scene:'snow',video:1,cond:[['Schnee ab 1.400 m',1],['Gute Sicht']],text:'Oben liegt noch eine geschlossene Schneedecke, die Spur ist aber gut getreten. Stöcke und Grödel haben geholfen.',likes:131,c:[['jonas','Danke, dann nehme ich die Grödel mit!']]},
 {id:'p3',u:'jonas',tour:'aueralm',f:.36,ago:28,scene:'mud',cond:[['Matschig',1]],text:'Nach dem Regen ist das Waldstück richtig schmierig. Ab der Forststraße läuft es wieder.',likes:37,c:[]},
 {id:'p4',u:'tobi',tour:'seerunde',f:.42,ago:5,scene:'lake',cond:[['Wenig los'],['Weg trocken']],text:'Kurzer Stopp am Steg. Wasser eiskalt, Aussicht umsonst.',likes:76,c:[['lena','Warst du drin?'],['tobi','Bis zu den Knien. Zählt das?']]},
 {id:'p5',u:'sepp',tour:'riederstein',f:.47,ago:9,scene:'ridge',cond:[['Weg trocken'],['Gute Sicht']],text:'Die letzten Stufen zum Riederstein ziehen sich, aber der Blick auf den See ist jede wert.',likes:89,c:[]},
 {id:'p6',u:'lena',tour:'baumgarten',f:.12,ago:26,scene:'forest',cond:[['Weg trocken']],text:'Der Waldweg ab Tegernsee ist frei, keine umgestürzten Bäume mehr.',likes:22,c:[]},
 {id:'p7',u:'mira',tour:'wallberg',f:.38,ago:46,scene:'scree',video:1,cond:[['Rutschige Steine',1]],text:'Unter dem Gipfel wird es felsig. Bei Nässe würde ich hier nicht gehen.',likes:64,c:[['sepp','Guter Hinweis.']]},
 {id:'p8',u:'jonas',tour:'seerunde',f:.72,ago:51,scene:'bike',cond:[['Viel los',1]],text:'Westufer bei bestem Licht. Am Wochenende lieber früh starten, da teilt man sich den Weg.',likes:55,c:[]}];

const KEY='spur-prototyp-2', base={liked:{},saved:{hirschberg:1},follow:{lena:1,jonas:1,mira:1},mine:[],say:{},rate:{},done:{},tab:'freunde'};
let S=structuredClone(base); try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const posts=()=>[...S.mine,...POSTS], P=id=>posts().find(p=>p.id===id);
const where=p=>{const t=T(p.tour);return at(t,(p.f||0)*t.len)};
const n1=(v,d=1)=>v.toLocaleString('de',{minimumFractionDigits:d,maximumFractionDigits:d}), n0=v=>Math.round(v).toLocaleString('de');
const dur=m=>{m=Math.round(m/5)*5;return (m/60|0)+':'+String(m%60).padStart(2,'0')+' h'};
const ago=p=>{const h=p.at?(Date.now()-p.at)/36e5:p.ago;return h<.02?'gerade eben':h<1?`vor ${Math.max(1,Math.round(h*60))} Min.`:h<12?`vor ${Math.round(h)} Std.`:h<36?'gestern':`vor ${Math.round(h/24)} Tagen`};
const av=u=>`<span class="av" style="background:${USERS[u][1]}" aria-hidden="true">${USERS[u][0].split(' ').map(w=>w[0]).join('')}</span>`;
const img=p=>p.photo?`<img src="${esc(p.photo)}" alt="Eigenes Foto">`:scene(p.scene);
const chips=c=>`<div class="conds">${c.map(([s,w])=>`<span class="chip ${w?'w':''}">${esc(s)}</span>`).join('')}</div>`;
const near=t=>posts().filter(p=>{if(p.tour===t.id)return true;const w=where(p);return nearest(t.pts,w.x,w.y).d<4}).sort((a,b)=>(a.at?0:a.ago)-(b.at?0:b.ago));
const rating=t=>S.rate[t.id]?(t.rate*t.n+S.rate[t.id])/(t.n+1):t.rate;
function shape(t){const X=t.pts.map(p=>p[0]),Y=t.pts.map(p=>p[1]),a=Math.min(...X),b=Math.min(...Y),k=40/Math.max(Math.max(...X)-a,Math.max(...Y)-b),ox=(52-(Math.max(...X)-a)*k)/2,oy=(52-(Math.max(...Y)-b)*k)/2;
 return `<svg class="shape" viewBox="0 0 52 52" aria-hidden="true"><path d="M${t.pts.filter((_,i)=>i%6===0).map(p=>((p[0]-a)*k+ox).toFixed(1)+' '+((p[1]-b)*k+oy).toFixed(1)).join('L')}"/></svg>`}
const strip=t=>`<button class="strip" data-go="tour-${t.id}">${shape(t)}<span><span class="tag ${t.off?'o':''}">${t.off?'Offizielle Tour':'Community-Tour'}</span><b>${t.name}</b><span class="dim">${n1(t.km)} km, ${n0(t.up)} Hm, ${dur(t.min)}</span></span>${ic('next')}</button>`;
const card=p=>`<article class="card"><div class="who">${av(p.u)}<div><b>${USERS[p.u][0]}</b><span>${ago(p)}${p.priv?', nur für Freunde':''}</span></div>${p.u!=='ich'?`<button class="fol" data-act="follow" data-id="${p.u}" aria-pressed="${!!S.follow[p.u]}">${S.follow[p.u]?'Gefolgt':'Folgen'}</button>`:''}</div>
 <${p.video?'button':'div'} class="pic" ${p.video?'data-act="play" aria-label="Video abspielen"':''}>${img(p)}${p.video?`<span class="play">${ic('play')}</span><i class="bar"></i>`:''}${p.cond.length?chips(p.cond):''}</${p.video?'button':'div'}>
 <div class="acts"><button data-act="like" data-id="${p.id}" class="${S.liked[p.id]?'on':''}" aria-pressed="${!!S.liked[p.id]}" aria-label="Gefällt mir">${ic('heart')}${p.likes+(S.liked[p.id]?1:0)}</button><button data-act="talk" data-id="${p.id}" aria-label="Kommentare">${ic('say')}${p.c.length+(S.say[p.id]||[]).length}</button><button class="r ${S.saved[p.tour]?'on sv':''}" data-act="save" data-id="${p.tour}" aria-pressed="${!!S.saved[p.tour]}">${ic('save')}Tour merken</button></div>
 ${p.text?`<p class="txt">${esc(p.text)}</p>`:''}${strip(T(p.tour))}</article>`;

let map=null, run=null, draft=null, route='', timer=0, hist=[], F={q:'',sport:'',diff:'',off:false};
const killMap=()=>{map?.stop();map=null};
const pinOf=p=>{const w=where(p);let i;if(p.photo){i=new Image();i.src=p.photo}else i=sceneImg(p.scene);return{id:p.id,x:w.x,y:w.y,img:i,warn:p.cond.some(c=>c[1])}};
const stroke=(t,main=1)=>({id:t.id,pts:t.pts,w:main?5:3.5,col:main?'#d92b1c':'#a3382d',edge:'#fff'});
const mark=k=>{if(!S.done[k]){S.done[k]=1;keep();signs()}};
let tt;const toast=s=>{const e=$('#toast');e.textContent=s;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2600)};

const VIEWS={
 feed(){
  const l=posts().filter(p=>S.tab==='region'||p.u==='ich'||S.follow[p.u]).sort((a,b)=>(b.at||0)-(a.at||0)||a.ago-b.ago);
  view.innerHTML=`<header class="top"><h2>Spur</h2><div class="seg"><button data-act="tab" data-id="freunde" aria-pressed="${S.tab==='freunde'}">Freunde</button><button data-act="tab" data-id="region" aria-pressed="${S.tab==='region'}">Region</button></div></header><p class="ex">Tegernseer Berge, Beiträge sind Beispiele</p>${l.map(card).join('')||'<p class="none">Noch nichts da. Folge jemandem unter „Region“.</p>'}`;
 },
 entdecken(){
  view.innerHTML=`<div class="find"><input type="search" id="q" placeholder="Tour, Gipfel oder Ort" aria-label="Suchen" value="${esc(F.q)}"></div><div class="scroll" id="filters"></div><div class="map" style="height:300px"><canvas></canvas>${zoomers}<span class="src">© OpenStreetMap</span></div><div id="hits"></div>`;
  map=new MapView(view.querySelector('canvas'),{drag:1,tour:id=>go('tour-'+id),pin:id=>openPost(id)}); hits(true);
 },
 tour(id){
  const t=T(id); if(!t) return go('feed'); const l=near(t), c=l.flatMap(p=>p.cond.map(k=>[p,k])).slice(0,3);
  view.innerHTML=`<div class="map thero"><canvas role="img" aria-label="Karte mit dem Verlauf der Tour"></canvas><button class="rb back" data-act="back" aria-label="Zurück">${ic('back')}</button><button class="rb save ${S.saved[id]?'on':''}" data-act="save" data-id="${id}" aria-label="Tour merken" aria-pressed="${!!S.saved[id]}">${ic('save')}</button><span class="src">© OpenStreetMap</span></div>
  <div class="pad"><span class="tag ${t.off?'o':''}">${t.off?'Offizielle Tour':'Community-Tour'}, ${esc(t.by)}</span><h2>${t.name}</h2><p class="dim">${t.sport}, ${t.diff.toLowerCase()}, ${n1(rating(t))} von 5 Sternen (${t.n+(S.rate[id]?1:0)})</p>
  <div class="stats"><div><b>${n1(t.km)}</b><span>km</span></div><div><b>${n0(t.up)}</b><span>Hm bergauf</span></div><div><b>${dur(t.min).replace(' h','')}</b><span>Stunden</span></div><div><b>${n0(t.top)}</b><span>m höchster</span></div></div></div>
  <section class="now"><h3>Wie ist es dort gerade?</h3>${c.map(([p,k])=>`<button data-act="post" data-id="${p.id}"><b>${esc(k[0])}</b><span>${USERS[p.u][0].split(' ')[0]}, ${ago(p)}</span></button>`).join('')||'<p>Noch keine Meldung. Sei die erste Person.</p>'}</section>
  <h3 class="s">Höhenprofil</h3><div class="prof"><svg id="prof" aria-hidden="true"></svg><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="Position auf der Tour"></div><p class="ex" id="ptxt" style="padding-top:8px">Über das Profil streichen, um die Stelle auf der Karte zu sehen.</p>
  <h3 class="s">Erlebt auf dieser Tour</h3><div class="reel">${l.map(p=>`<button data-act="post" data-id="${p.id}"><span class="pic">${img(p)}</span><b>${USERS[p.u][0]}</b><span class="dim">bei km ${n1(kmOn(t,p))}</span></button>`).join('')||'<p class="dim">Noch keine Beiträge.</p>'}</div>
  <h3 class="s">Deine Bewertung</h3><div class="stars" style="padding:0 6px 8px">${starBtns('rate',S.rate[id]||0,id)}</div><p class="ex">Verlauf aus echten Wegen berechnet. Beiträge, Zustände und Bewertungen sind Beispiele, bitte nicht zur Tourenplanung nutzen.</p>
  <div class="cta"><button class="btn" data-act="start" data-id="${id}">${ic('rec')}Tour starten</button></div>`;
  map=new MapView(view.querySelector('canvas')); map.lines=[stroke(t)]; map.pins=l.map(pinOf); map.fit(t.pts,42);
  const base=map.pins; profile(t,l); $('#scrub').addEventListener('input',e=>{const a=at(t,e.target.value/1000*t.len);map.pins=[...base,{x:a.x,y:a.y,col:'#ffd21f'}];map.paint();profile(t,l,e.target.value/1000);$('#ptxt').textContent=`Bei km ${n1(e.target.value/1000*t.km)} auf ${n0(a.e)} m`});
  mark('tour');
 },
 los(){
  const l=[...new Set([...Object.keys(S.saved).filter(k=>S.saved[k]),'neureuth','seerunde'])].map(T).filter(Boolean);
  view.innerHTML=`<header class="top"><h2>Losgehen</h2></header><div class="pad" style="padding-top:0"><p>Zeichne einfach auf. Danach erkennt die App, welche Tour du gegangen bist.</p><div class="row" style="margin-top:14px"><button class="btn" data-act="start" data-id="">${ic('rec')}Frei aufzeichnen</button></div></div><h3 class="s">Oder einer Tour folgen</h3><div class="list">${l.map(strip).join('')}</div>`;
 },
 profil(){
  const s=S.mine.reduce((a,p)=>({km:a.km+p.km,up:a.up+p.up}),{km:0,up:0}), sv=Object.keys(S.saved).filter(k=>S.saved[k]).map(T).filter(Boolean);
  view.innerHTML=`<header class="top"><h2>Dein Profil</h2></header><div class="pad" style="padding-top:0"><div class="stats" style="margin-top:0"><div><b>${S.mine.length}</b><span>Beiträge</span></div><div><b>${n1(s.km)}</b><span>km geteilt</span></div><div><b>${n0(s.up)}</b><span>Hm geteilt</span></div><div><b>${Object.values(S.follow).filter(Boolean).length}</b><span>gefolgt</span></div></div></div>
  ${S.mine.length?`<div class="grid3">${S.mine.map(p=>`<button class="pic" data-act="post" data-id="${p.id}" aria-label="Beitrag öffnen">${img(p)}</button>`).join('')}</div>`:'<p class="none">Dein erster Beitrag entsteht nach deiner ersten Tour.</p>'}
  <h3 class="s">Gemerkte Touren</h3><div class="list">${sv.map(strip).join('')||'<p class="none">Noch keine gemerkt.</p>'}</div><h3 class="s">Leute</h3>${Object.keys(USERS).filter(u=>u!=='ich').map(u=>`<div class="who">${av(u)}<div><b>${USERS[u][0]}</b><span>${POSTS.filter(p=>p.u===u).length} Beiträge</span></div><button class="fol" data-act="follow" data-id="${u}" aria-pressed="${!!S.follow[u]}">${S.follow[u]?'Gefolgt':'Folgen'}</button></div>`).join('')}<div class="pad"><button class="btn q" style="width:100%" data-act="reset">Prototyp zurücksetzen</button></div>`;
 },
 unterwegs(){ if(!run) return go('los'); navView(); },
 teilen(){ if(!draft) return go('feed'); shareView(); }
};
const zoomers=`<div class="zoom"><button class="rb" data-act="zin" aria-label="Vergrößern">${ic('plus')}</button><button class="rb" data-act="zout" aria-label="Verkleinern">${ic('minus')}</button></div>`;
const kmOn=(t,p)=>{if(p.tour===t.id)return p.f*t.km;const w=where(p);return t.cum[nearest(t.pts,w.x,w.y).i]/t.len*t.km};
const starBtns=(act,v,id='')=>[1,2,3,4,5].map(i=>`<button data-act="${act}" data-v="${i}" data-id="${id}" class="${i<=v?'y':''}" aria-label="${i} ${i>1?'Sterne':'Stern'}" aria-pressed="${i===v}">${ic('star')}</button>`).join('');
function hits(fit){
  const q=F.q.trim().toLowerCase(), hit=s=>s.toLowerCase().includes(q);
  $('#filters').innerHTML=[['off','Offiziell',F.off],...['Wandern','Mountainbike','Radtour'].map(s=>['sport',s,F.sport===s]),...['Leicht','Mittel','Schwer'].map(s=>['diff',s,F.diff===s])].map(([k,s,on])=>`<button class="f" data-act="filter" data-k="${k}" data-id="${s}" aria-pressed="${on}">${s}</button>`).join('');
  const l=TOURS.filter(t=>(!F.off||t.off)&&(!F.sport||t.sport===F.sport)&&(!F.diff||t.diff===F.diff)&&(!q||hit(t.name)||hit(t.sport)||POIS.some(([n,x,y])=>hit(n)&&nearest(t.pts,x,y).d<9)||near(t).some(p=>hit(p.text))));
  const ps=posts().filter(p=>l.some(t=>t.id===p.tour));
  $('#hits').innerHTML=l.length?`<h3 class="s">${l.length} ${l.length===1?'Tour':'Touren'}</h3><div class="list">${l.map(strip).join('')}</div><h3 class="s">Beiträge dazu</h3><div class="reel">${ps.map(p=>`<button data-act="post" data-id="${p.id}"><span class="pic">${img(p)}</span><b>${T(p.tour).name}</b><span class="dim">${ago(p)}</span></button>`).join('')||'<p class="dim">Noch keine Beiträge.</p>'}</div>`:'<p class="none">Nichts gefunden. Versuche einen anderen Ort oder nimm Filter heraus.</p>';
  map.lines=l.map(t=>stroke(t,l.length<3)); map.pins=ps.map(pinOf); map.moved=false; if(l.length) map.fit(l.flatMap(t=>t.pts),30); map.paint();
}
function profile(t,l,f){
  const s=$('#prof'), w=s.clientWidth||360, h=120, lo=Math.min(...t.ele), hi=Math.max(t.max,lo+150), X=i=>t.cum[i]/t.len*w, Y=e=>94-(e-lo)/(hi-lo)*76;
  const d=t.ele.map((e,i)=>X(i).toFixed(1)+' '+Y(e).toFixed(1)).join('L'), a=f!==undefined&&at(t,f*t.len);
  s.innerHTML=`<path d="M0 98L${d}L${w} 98Z" fill="light-dark(#cfe0b4,#33452f)"/><path d="M${d}" fill="none" stroke="var(--route)" stroke-width="3"/>${l.map(p=>{const k=kmOn(t,p)/t.km,q=at(t,k*t.len);return`<circle cx="${k*w}" cy="${Y(q.e)}" r="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/>`}).join('')}${a?`<path d="M${f*w} 0V98" stroke="var(--ink)" stroke-width="2"/><circle cx="${f*w}" cy="${Y(a.e)}" r="8" fill="#ffd21f" stroke="#14191c" stroke-width="3"/>`:''}<text x="0" y="116">0 km</text><text x="${w}" y="116" text-anchor="end">${n1(t.km)} km</text><text x="0" y="12">${n0(t.top)} m</text>`;
}

/* Aufzeichnen und Navigieren (GPS simuliert) */
function start(id){
  const free=!id, t=T(id||'riederstein');
  run={t,free,s:0,pts:[],off:0,side:0,shots:[],seen:{},paused:false,fast:1,follow:true,last:0,wob:Math.random()*9}; go('unterwegs'); mark('los');
}
const gps=()=>{const r=run,a=at(r.t,r.s),L=Math.hypot(a.dx,a.dy)||1,j=Math.sin(r.s*.9+r.wob)*.35+r.side;return{x:a.x-a.dy/L*j,y:a.y+a.dx/L*j,e:a.e,a:Math.atan2(a.dy,a.dx)+Math.PI/2}};
function navView(){
  const r=run; view.classList.add('full');
  view.innerHTML=`<div class="go"><div class="map"><canvas></canvas><div class="lead" id="lead" role="status"></div>${zoomers.replace('</div>',`<button class="rb" data-act="center" aria-label="Auf Position zentrieren">${ic('aim')}</button></div>`)}<div id="pop"></div></div><div class="dash"><div class="stats" id="st"></div><div class="prog"><i id="pg"></i></div><div class="row"><button class="btn q" data-act="pause" id="pb"></button><button class="btn" data-act="shot">${ic('cam')}Foto</button><button class="btn end" data-act="finish">Beenden</button></div><div class="sim"><span>GPS simuliert:</span><button data-act="ff">Vorspulen</button>${r.free?'':'<button data-act="astray">Falsch abbiegen</button>'}</div></div></div>`;
  map=new MapView(view.querySelector('canvas'),{drag:1,move:()=>{r.follow=false},pin:openPost}); map.z=1.9; map.moved=true;
  r.near=near(r.t).filter(p=>p.u!=='ich').map(p=>({p,s:kmOn(r.t,p)/r.t.km*r.t.len})); r.pins=r.near.map(n=>pinOf(n.p)); pauseLabel(); r.last=0; const my=r; const loop=ts=>{ if(run!==my||route!=='unterwegs')return; tick(ts); requestAnimationFrame(loop)}; requestAnimationFrame(loop);
}
const pauseLabel=()=>{$('#pb').innerHTML=run.paused?ic('play')+'Weiter':ic('pause')+'Pause'};
function tick(ts){
  const r=run,t=r.t,dt=r.last?Math.min(.1,(ts-r.last)/1000):0; r.last=ts;
  if(!r.paused&&$('#sheet').hidden){
    if(r.off>0){r.off-=dt;r.side+=((r.off>2?9:0)-r.side)*Math.min(1,dt*1.6)}else r.side*=1-Math.min(1,dt*2);
    if(ts>r.fastEnd)r.fast=1;
    r.s=Math.min(t.len,r.s+dt*t.len/75*r.fast);
  }
  const g=gps(),lp=r.pts[r.pts.length-1]; if(!lp||Math.hypot(lp[0]-g.x,lp[1]-g.y)>1.1) r.pts.push([g.x,g.y,g.e]);
  map.lines=[...(r.free?[]:[{id:'',pts:t.pts,w:7,col:'#d92b1c',edge:'#fff'}]),{pts:r.pts,w:4,col:'#1f6fae',edge:r.free?'#fff':''}];
  const nr=nearest(t.pts,g.x,g.y),off=nr.d*M,lost=!r.free&&off>60; if(lost)map.lines.push({pts:[[g.x,g.y],t.pts[nr.i]],w:3,col:'#14191c',dash:[4,7]});
  map.pins=[...r.pins,...r.shots.map(q=>({x:q.x,y:q.y,col:'#ffd21f'})),{x:g.x,y:g.y,me:1,a:g.a}]; if(r.follow){map.x=g.x;map.y=g.y;map.lim()} map.paint();
  if(ts-(r.ui||0)<200&&r.s<t.len) return; r.ui=ts;
  const f=r.s/t.len,km=f*t.km,ld=$('#lead'); let html;
  if(lost){html=`<b>${n0(Math.round(off/10)*10)} m neben der Route</b><span>Folge der gestrichelten Linie zurück</span>`;r.lost=1}
  else if(r.free) html=`<b>Aufzeichnung läuft</b><span>${n0(g.e)} m Höhe, ohne geplante Tour</span>`;
  else{const nx=stopsOf(t).find(p=>p[1]>r.s+1);html=nx?`<b>${esc(nx[0])}</b><span>in ${n1((nx[1]-r.s)/t.len*t.km)} km, ${n0(GEO.peaks.find(p=>p[0]===nx[0])?.[1]||at(t,nx[1]).e)} m Höhe</span>`:`<b>Ziel</b><span>in ${n1(t.km-km)} km</span>`}
  if(ld.dataset.h!==html){ld.dataset.h=html;ld.innerHTML=html} ld.classList.toggle('off',lost);
  const st=[[n1(km),r.free?'km':'von '+n1(t.km)+' km'],[(f*t.min/60|0)+':'+String(Math.floor(f*t.min%60)).padStart(2,'0'),'Stunden'],[n0(climb(r.pts)),'Hm bergauf'],[n0(g.e),'m Höhe']];
  $('#st').innerHTML=st.map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join(''); $('#pg').style.width=(r.free?0:f*100)+'%';
  const n=r.near.find(n=>!r.seen[n.p.id]&&Math.abs(n.s-r.s)<t.len*.02);
  if(n){r.seen[n.p.id]=1;$('#pop').innerHTML=`<button class="pop" data-act="post" data-id="${n.p.id}"><span class="pic">${img(n.p)}</span><span><b>${USERS[n.p.u][0]} war hier, ${ago(n.p)}</b><p>${esc(n.p.text)}</p></span></button>`;r.popEnd=ts+7000;mark('post')}
  if(r.popEnd&&ts>r.popEnd&&$('#sheet').hidden){$('#pop').innerHTML='';r.popEnd=0}
  if(r.s>=t.len) finish();
}
const stopsOf=t=>t.stops||=POIS.flatMap(([n,x,y])=>{const k=nearest(t.pts,x,y);return k.d<9&&t.cum[k.i]>t.len*.04&&t.cum[k.i]<t.len*.96?[[n,t.cum[k.i]]]:[]}).sort((a,b)=>a[1]-b[1]);
function climb(p){let u=0,r=p[0]?.[2];for(const q of p){if(q[2]-r>5){u+=q[2]-r;r=q[2]}else if(r-q[2]>5)r=q[2]}return u}
const sceneAt=(t,g)=>t.sport!=='Wandern'?(g.e>900?'mud':'bike'):g.e>1450?'ridge':g.e>1150?'scree':g.e<760?'lake':'forest';
function shot(){const g=gps(),t=run.t;run.shots.push({scene:sceneAt(t,g),x:g.x,y:g.y});toast(`Foto bei km ${n1(run.s/t.len*t.km)} gespeichert`)}

/* Aufgezeichnete Strecke mit allen bekannten Touren vergleichen (Toleranz rund 65 m) */
function match(track){
  const len=p=>p.reduce((s,q,i)=>i?s+Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]):0,0), L=len(track);
  return TOURS.map(t=>{const on=track.filter(p=>nearest(t.pts,p[0],p[1]).d<4.2).length/track.length, cov=t.pts.filter(p=>nearest(track,p[0],p[1]).d<4.2).length/t.pts.length;
    return{t,on,cov:Math.min(cov,L/t.len),score:Math.min(on,cov,L/t.len,t.len/L)}}).sort((a,b)=>b.score-a.score||b.on-a.on)[0];
}
function finish(){
  const r=run; if(r.pts.length<12) return toast('Geh noch ein Stück, dann kannst du beenden.');
  const m=match(r.pts), km=r.s/r.t.len*r.t.km, up=climb(r.pts), h=r.pts[r.pts.length>>1], sh=r.shots.length?r.shots:[{scene:sceneAt(r.t,{e:h[2]}),x:h[0],y:h[1]}];
  draft={m,km,up,min:r.s/r.t.len*r.t.min,track:r.pts,shots:sh,pick:0,photo:'',text:'',cond:[],rate:0,priv:false,hide:true}; run=null; go('teilen'); mark('fertig');
}
const CONDS=[['Weg trocken'],['Gute Sicht'],['Hütte offen'],['Wenig los'],['Matschig',1],['Schnee',1],['Viel los',1],['Weg versperrt',1]];
function shareView(){
  const d=draft,m=d.m,full=m.score>=.85;
  view.innerHTML=`<header class="top"><h2>Geschafft</h2><button class="rb" style="box-shadow:none" data-act="discard" aria-label="Verwerfen">${ic('x')}</button></header>
  <div class="map" style="height:200px"><canvas role="img" aria-label="Deine aufgezeichnete Strecke"></canvas><span class="src">© OpenStreetMap</span></div>
  <div class="match ${full?'':'part'}">${full?'Tour erkannt':'Teilstück erkannt von'}<b>${m.t.name}</b>${full?`${Math.round(m.score*100)} % Übereinstimmung mit deiner Strecke`:`${Math.round(m.cov*100)} % der Tour gegangen`}</div>
  <div class="pad"><div class="stats" style="margin:0"><div><b>${n1(d.km)}</b><span>km</span></div><div><b>${n0(d.up)}</b><span>Hm bergauf</span></div><div><b>${dur(d.min).replace(' h','')}</b><span>Stunden</span></div><div><b>${n0(full?m.t.top:Math.max(...d.track.map(p=>p[2])))}</b><span>m höchster</span></div></div></div>
  <h3 class="s" style="padding-top:4px">Dein Beitrag</h3><div class="pick" id="pick"></div>
  <div class="pad" style="padding-top:4px"><label class="lbl" for="txt" style="margin-top:6px">Wie war es?</label><textarea id="txt" rows="3" maxlength="400" placeholder="Was sollten andere wissen?">${esc(d.text)}</textarea>
  <span class="lbl">Wie ist es dort gerade?</span><div class="wrap" id="cd"></div><span class="lbl">Tour bewerten</span><div class="stars" id="rs" style="margin-left:-10px"></div>
  <div style="margin-top:12px">${[['hide','Start und Ziel verbergen','Die ersten und letzten 400 m bleiben privat',d.hide],['priv','Nur für Freunde','Sonst sehen ihn alle, die diese Tour öffnen',d.priv],['strava','Auch zu Strava senden','Im Prototyp noch ohne Funktion',d.strava]].map(([k,a,b,v])=>`<label class="sw"><span>${a}<small>${b}</small></span><input type="checkbox" id="sw-${k}" data-sw="${k}" ${v?'checked':''}></label>`).join('')}</div></div>
  <div class="cta"><button class="btn" data-act="publish">Beitrag teilen</button></div>`;
  map=new MapView(view.querySelector('canvas'),{plain:1}); trim(); map.fit(d.track,26); picks(); conds();
  $('#txt').addEventListener('input',e=>{d.text=e.target.value});
}
function trim(){const d=draft,c=[0];d.track.forEach((p,i,a)=>{if(i)c.push(c[i-1]+Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1]))});const L=c[c.length-1],k=d.hide?Math.min(400/M,L/4):0,p=d.track.filter((_,i)=>c[i]>=k&&c[i]<=L-k);
  map.lines=[{pts:p,w:5,col:'#1f6fae',edge:'#fff'}];map.pins=d.shots.map(q=>({x:q.x,y:q.y,col:'#ffd21f'}));map.paint()}
function picks(){const d=draft;$('#pick').innerHTML=(d.photo?`<button data-act="pick" data-v="-1" aria-pressed="${d.pick<0}" aria-label="Eigenes Foto"><span class="pic"><img src="${esc(d.photo)}" alt=""></span></button>`:'')+d.shots.map((s,i)=>`<button data-act="pick" data-v="${i}" aria-pressed="${d.pick===i}" aria-label="Foto ${i+1}"><span class="pic">${scene(s.scene)}</span></button>`).join('')+`<label>${ic('plus')}Eigenes Foto<input type="file" id="file" accept="image/*"></label>`;
  $('#file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{const k=Math.min(1,900/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);d.photo=c.toDataURL('image/jpeg',.8);d.pick=-1;URL.revokeObjectURL(u);picks()};i.onerror=()=>toast('Dieses Bild lässt sich nicht öffnen.');i.src=u})}
function conds(){const d=draft;$('#cd').innerHTML=CONDS.map(([s])=>`<button class="f" data-act="cond" data-id="${s}" aria-pressed="${d.cond.includes(s)}">${s}</button>`).join('');$('#rs').innerHTML=starBtns('drate',d.rate)}
function publish(){
  const d=draft,s=d.pick<0?d.shots[0]:d.shots[d.pick],t=d.m.t,k=nearest(t.pts,s.x,s.y).i;
  S.mine.unshift({id:'m'+Date.now(),u:'ich',tour:t.id,f:t.cum[k]/t.len,at:Date.now(),scene:s.scene,photo:d.pick<0?d.photo:'',cond:CONDS.filter(c=>d.cond.includes(c[0])),text:d.text.trim(),likes:0,c:[],km:d.km,up:d.up,priv:d.priv});
  if(d.rate)S.rate[t.id]=d.rate; draft=null; mark('teilen'); keep(); hist=[]; go('feed'); toast('Geteilt. Dein Beitrag hängt jetzt an der Tour.');
}

/* Blätter von unten */
let opener=null;
function sheet(html){opener=document.activeElement;const s=$('#sheet');s.innerHTML=`<button class="rb x" style="box-shadow:none" data-act="close" aria-label="Schließen">${ic('x')}</button>`+html;s.hidden=$('#shade').hidden=false;s.scrollTop=0;s.querySelector('.x').focus()}
function closeSheet(){if($('#sheet').hidden)return;$('#sheet').hidden=$('#shade').hidden=true;$('#sheet').innerHTML='';opener?.isConnected&&opener.focus()}
function openPost(id){const p=P(id);if(p){sheet(card(p));$('#sheet').dataset.p=id;$('#sheet').dataset.k='post';mark('post')}}
function talk(id){const p=P(id),l=[...p.c,...(S.say[id]||[]).map(s=>['ich',s])];sheet(`<h3 class="s" style="padding-top:0">Kommentare</h3>${l.map(([u,s])=>`<div class="cm">${av(u)}<div><b>${USERS[u][0]}</b><br>${esc(s)}</div></div>`).join('')||'<p class="none">Noch keine Kommentare.</p>'}<form class="say"><input type="text" id="cin" maxlength="200" placeholder="Kommentar schreiben" aria-label="Kommentar"><button class="btn">Senden</button></form>`);
  $('#sheet').dataset.k='talk'; $('#sheet form').addEventListener('submit',e=>{e.preventDefault();const v=$('#cin').value.trim();if(!v)return;(S.say[id]||=[]).push(v);keep();const o=opener;talk(id);opener=o;refresh(true)})}

const STEPS=[['post','Beitrag ansehen'],['tour','Verlinkte Tour öffnen'],['los','Tour starten und folgen'],['fertig','Ankommen, Tour wird erkannt'],['teilen','Beitrag teilen']];
function signs(){$('#signs').innerHTML=STEPS.map(([k,s])=>`<button data-step="${k}">${s}${S.done[k]?ic('ok','erledigt'):''}</button>`).join('')}
function step(k){
  if(k==='post'){go('feed');openPost('p2')} if(k==='tour')go('tour-hirschberg'); if(k==='los')start('hirschberg');
  if(k==='fertig'||k==='teilen'){ if(draft)return go('teilen'); if(!run||run.free)start('hirschberg'); const r=run,t=r.t; for(;r.s<t.len;r.s=Math.min(t.len,r.s+1.2)){const g=gps();r.pts.push([g.x,g.y,g.e]);if(!r.shots.length&&r.s>t.len*.45)shot()} finish(); }
}
function tabs(){const c=route.startsWith('tour')?'':route;$('#tabs').innerHTML=[['feed','feed','Feed'],['entdecken','map','Entdecken'],['los','rec','Los'],['profil','me','Profil']].map(([r,i,s])=>`<button data-go="${r}" ${c===r?'aria-current="page"':''}>${ic(i)}${s}</button>`).join('');$('#tabs').hidden=route==='unterwegs'||route==='teilen'||route.startsWith('tour')}
function go(r,back){
  if(route&&route!==r&&!back&&!['unterwegs','teilen'].includes(route))hist.push(route);
  closeSheet();killMap();route=r;view.classList.remove('full');view.scrollTop=0;
  const [v,...a]=r.split('-');if(!VIEWS[v]){route='feed';VIEWS.feed()}else VIEWS[v](a.join('-'));
  if(route===r||!VIEWS[v]){tabs();try{if(!['unterwegs','teilen'].includes(route)&&location.hash!=='#'+route)history.replaceState(null,'','#'+route)}catch{}}
}
function refresh(stay){if(['feed','profil','los'].includes(route)||route.startsWith('tour')){const y=view.scrollTop;killMap();const[v,...a]=route.split('-');VIEWS[v](a.join('-'));view.scrollTop=y}}

const ACT={
 tab:e=>{S.tab=e.id;keep();VIEWS.feed()}, follow:e=>{S.follow[e.id]=!S.follow[e.id];keep();toast(S.follow[e.id]?`Du folgst ${USERS[e.id][0]}`:`Du folgst ${USERS[e.id][0]} nicht mehr`);redo()},
 like:e=>{S.liked[e.id]=!S.liked[e.id];keep();redo()}, save:e=>{S.saved[e.id]=!S.saved[e.id];keep();toast(S.saved[e.id]?'Tour gemerkt':'Tour nicht mehr gemerkt');redo()},
 talk:e=>talk(e.id), post:e=>openPost(e.id), close:closeSheet, back:()=>go(hist.pop()||'feed',1),
 play:(e,b)=>{b.classList.remove('playing');void b.offsetWidth;b.classList.add('playing');clearTimeout(b.t);b.t=setTimeout(()=>b.classList.remove('playing'),9000);mark('post')},
 zin:()=>map.zoom(1.5), zout:()=>map.zoom(1/1.5), center:()=>{run.follow=true},
 filter:e=>{if(e.k==='off')F.off=!F.off;else F[e.k]=F[e.k]===e.id?'':e.id;hits()},
 rate:e=>{S.rate[e.id]=+e.v;keep();toast('Bewertung gespeichert');redo()}, start:e=>start(e.id),
 pause:()=>{run.paused=!run.paused;pauseLabel()}, shot, finish, ff:()=>{run.fast=7;run.fastEnd=run.last+1800}, astray:()=>{run.off=5},
 pick:e=>{draft.pick=+e.v;picks()}, cond:e=>{const c=draft.cond,i=c.indexOf(e.id);i<0?c.push(e.id):c.splice(i,1);conds()}, drate:e=>{draft.rate=+e.v;conds()}, publish,
 discard:()=>{sheet('<div class="pad" style="padding-top:0"><h2 style="font-size:22px">Aufzeichnung verwerfen?</h2><p style="margin-bottom:16px">Strecke, Fotos und Text gehen verloren.</p><div class="row"><button class="btn q" data-act="close">Behalten</button><button class="btn end" data-act="drop">Verwerfen</button></div></div>');$('#sheet').dataset.k=''},
 drop:()=>{draft=null;go('los')}, reset:()=>{S=structuredClone(base);keep();signs();hist=[];go('feed');toast('Alles zurückgesetzt')}
};
function redo(){const s=$('#sheet');if(!s.hidden&&s.dataset.k==='post'){const y=s.scrollTop,o=opener;s.querySelector('article').outerHTML=card(P(s.dataset.p));s.scrollTop=y;opener=o} refresh()}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act],[data-go],[data-step]'); if(!b){if(e.target.id==='shade')closeSheet();return}
  if(b.dataset.step)return step(b.dataset.step); if(b.dataset.go)return run&&route==='unterwegs'?(closeSheet()):go(b.dataset.go);
  ACT[b.dataset.act]?.(b.dataset,b);
});
document.addEventListener('input',e=>{if(e.target.id==='q'){F.q=e.target.value;hits()}});
document.addEventListener('change',e=>{const k=e.target.dataset?.sw;if(k){draft[k]=e.target.checked;if(k==='hide')trim()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.key==='Tab'&&!$('#sheet').hidden){const f=[...$('#sheet').querySelectorAll('button,input')],a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&a===f.at(-1)){e.preventDefault();f[0].focus()}}});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h&&h!==route)go(h)});
new MutationObserver(()=>map?.paint()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
document.fonts?.ready.then(()=>map?.paint());
$('.range').innerHTML=`<path d="M0 300V190L70 150 130 175 215 95 270 140 330 110 420 165 500 100 585 155 660 120 800 185V300Z" fill="var(--m1)"/><path d="M0 300V225L90 185 160 215 250 165 340 220 430 180 520 225 640 170 800 235V300Z" fill="var(--m2)"/><path d="M0 300V262Q120 225 260 255T540 250 800 268V300Z" fill="var(--m3)"/>`;
const hot=window.claude?.hot, boot=d=>{if(d?.draft?.m){draft=d.draft;draft.m.t=T(draft.m.id)} signs(); const h=location.hash.slice(1); go(draft?'teilen':/^(feed|entdecken|los|profil|tour-)/.test(h)?h:'feed')};
hot?.snapshot?.(()=>draft?{draft:{...draft,m:{...draft.m,id:draft.m.t.id,t:null}}}:{});
hot?.ready?hot.ready(boot):boot(hot?.data);
}
