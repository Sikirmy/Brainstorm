{
let view=document.querySelector('#view'), fresh=false; const $=s=>document.querySelector(s), phone=$('#phone'), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ic=(n,l)=>`<svg class="i" viewBox="0 0 24 24" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}>${{
 find:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',feed:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M3 20h18M7 13l4-5 3 4 2-2 3 3"/>',map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',rec:'<path d="M12 3l7 17-7-4-7 4z"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
 heart:'<path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 14.5 12 20 12 20z"/>',say:'<path d="M4 5h16v11H11l-5 4v-4H4z"/>',save:'<path d="M6 3h12v18l-6-5-6 5z"/>',next:'<path d="M9 5l7 7-7 7"/>',back:'<path d="M15 5l-7 7 7 7"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',
 play:'<path d="M8 5v14l11-7z"/>',star:'<path d="M12 3l2.7 5.9 6.300.7-4.7 4.3 1.3 6.300L12 17l-5.6 3.2 1.300-6.300L3 9.6l6.300-.7z"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',aim:'<circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',cam:'<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3.5"/>',pause:'<path d="M8 5v14M16 5v14"/>',left:'<path d="M15 5l-7 7 7 7"/>',group:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-4 3-6 6.5-6s5.900 2 6.5 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .8 3.200 2.6 3.5 5.5"/>',ok:'<path d="M4 12l5 6L20 6"/>',send:'<path d="M12 15V4M7.5 8L12 3.500 16.500 8M5 13v7h14v-7"/>',pin:'<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>'}[n]}</svg>`;
const USERS={lena:['Lena Brandl','#c2452c'],jonas:['Jonas Wirth','#2a6f97'],mira:['Mira Kofler','#8a5a9e'],tobi:['Tobi Egger','#3d7f78'],sepp:['Sepp Reiter','#8f6a2a'],finn:['Finn Berger','#4d7a3a'],nia:['Nia Vogt','#a8455f'],leo:['Leo Sander','#3f5fa8'],ich:['Du','#39434d']}, first=u=>USERS[u][0].split(' ')[0];
const T=id=>TOURS.find(t=>t.id===id);
// Fotos stehen in photos.js. Personen, Texte und Zustände sind erfunden.
const POSTS=[
 {id:'p1',u:'mira',tour:'neureuth',ago:3,shots:[{scene:'neu1',f:.3},{scene:'neu2',f:.24},{scene:'neu3',f:.36}],cond:[['Hütte offen'],['Weg gespurt']],text:'Winterabend auf der Neureuth. Der Weg ist gut gespurt, für den Abstieg lohnt sich eine Stirnlampe.',likes:48,c:[['tobi','Wie voll war es?'],['mira','Unter der Woche ganz entspannt.']]},
 {id:'p2',u:'lena',tour:'hirschberg',ago:20,mit:['jonas'],shots:[{scene:'hir1',f:.34},{scene:'hir2',f:.4},{scene:'hir3',f:.46},{scene:'hir4',f:.56}],cond:[['Schnee ab 1.400 m',1],['Nebel',1]],text:'Unten dichter Nebel, oben liegt noch Schnee. Die Markierung ist gut zu finden, Stöcke haben geholfen.',likes:131,c:[['jonas','Schön war das. Nächstes Mal früher los!']]},
 {id:'p3',u:'jonas',tour:'aueralm',ago:28,shots:[{scene:'wald1',f:.36},{scene:'mtb1',f:.5}],cond:[['Matschig',1]],text:'Nach dem Regen ist das Waldstück richtig schmierig. Ab der Forststraße läuft es wieder.',likes:37,c:[]},
 {id:'p4',u:'tobi',tour:'seerunde',ago:2,shots:[{scene:'see1',f:.42},{scene:'see2',f:.5},{scene:'see3',f:.62}],cond:[['Wenig los'],['Weg trocken']],text:'Kurzer Stopp am Steg. Wasser eiskalt, Aussicht umsonst.',likes:76,c:[['lena','Warst du drin?'],['tobi','Bis zu den Knien. Zählt das?']]},
 {id:'p5',u:'sepp',tour:'riederstein',ago:9,shots:[{scene:'rie1',f:.42},{scene:'rie2',f:.47},{scene:'rie3',f:.49}],cond:[['Weg trocken'],['Gute Sicht']],text:'Die letzten Stufen zum Riederstein ziehen sich, aber der Blick auf den See ist jede wert.',likes:89,c:[]},
 {id:'p6',u:'lena',tour:'baumgarten',ago:26,shots:[{scene:'bau1',f:.12},{scene:'bau2',f:.2}],cond:[['Weg trocken']],text:'Der Waldweg ab Tegernsee ist frei, keine umgestürzten Bäume mehr. Nur viel Laub.',likes:22,c:[]},
 {id:'p7',u:'mira',tour:'wallberg',ago:46,mit:['sepp'],shots:[{scene:'wal1',f:.38},{scene:'wal2',f:.4},{scene:'wal3',f:.52}],cond:[['Rutschige Steine',1]],text:'Unter dem Gipfel wird es felsig. Bei Nässe würde ich hier nicht gehen.',likes:64,c:[['sepp','Guter Hinweis.']]},
 {id:'p8',u:'jonas',tour:'seerunde',ago:51,shots:[{scene:'see4',f:.72},{scene:'see5',f:.12},{scene:'see6',f:.6}],cond:[['Viel los',1]],text:'Westufer bei bestem Licht. Am Wochenende lieber früh starten, da teilt man sich den Weg.',likes:55,c:[]},
 {id:'p9',u:'lena',tour:'wallberg',ago:74,shots:[{scene:'wal5',f:.39}],cond:[['Schnee',1],['Gute Sicht']],text:'Über den Wolken. Mehr muss man dazu nicht sagen.',likes:203,c:[]},
 {id:'v1',u:'finn',tour:'saeuling',ago:6,shots:[{scene:'c_saeuling',f:.499}],cond:[['Felsiger Gipfel',1],['Gute Sicht']],text:'Wolkenkino am Säuling. Oben wird es felsig, da brauchst du die Hände.',likes:12400,c:[['nia','Endlich weiß ich, wo das ist!'],['leo','Gemerkt für den Sommer.']]},
 {id:'v2',u:'leo',tour:'first',ago:15,shots:[{scene:'c_first',f:.036}],cond:[['Viel los',1]],text:'Einmal über die Kante und dann weiter zum Bachalpsee. Früh kommen lohnt sich.',likes:38900,c:[['lena','Ist das schlimm mit Höhenangst?'],['leo','Der Steg ist breit, aber man sieht nach unten.']]},
 {id:'v3',u:'nia',tour:'landwasser',ago:31,shots:[{scene:'c_landwasser',f:.377}],cond:[['Weg trocken'],['Wenig los']],text:'Alle fahren drüber. Von unten ist es schöner.',likes:21700,c:[['tobi','Kommt da oft ein Zug?']]},
 {id:'v4',u:'leo',tour:'hooker',ago:55,shots:[{scene:'c_hooker',f:.3}],cond:[['Weg trocken']],text:'Bohlenweg, Hängebrücken und am Ende ein Gletschersee. Fast flach, geht mit jedem.',likes:64200,c:[]},
 {id:'v5',u:'nia',tour:'bueelen',ago:80,shots:[{scene:'c_bueelen',f:.499}],cond:[['Erster Schnee',1]],text:'Kaum jemand kennt das Büelenhorn. Jetzt kennst du es.',likes:9300,c:[]}];
// Video ohne bekannte Route: Die Community sucht mit
const ASK=[{id:'a1',u:'finn',tour:'',ago:9,shots:[{scene:'c_dolomiten',f:0}],cond:[],text:'Abendglühen in den Dolomiten. Wer erkennt die Wand?',likes:5200,c:[['nia','Sieht unglaublich aus.']],frag:214}];
const ALLE=['v1','p1','v2','a1','p5','v3','p2','v4','p9','v5','p4','p7'], FEEDS=['alle','region','freunde'];

const KEY='spur-prototyp-2', base={liked:{},saved:{hirschberg:1},follow:{lena:1,jonas:1,mira:1},mine:[],say:{},rate:{},done:{},tab:'alle',v:0,frag:{},plans:[],inv:0};
let S=structuredClone(base); try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
if(S.v<4){S.v=4;S.tab='alle'}
// Beiträge aus der ersten Version hatten nur ein Bild
S.mine=S.mine.map(p=>p.shots?p:{...p,shots:[{scene:p.scene,photo:p.photo,f:p.f}]});
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch{return false}};
const posts=()=>[...S.mine,...POSTS], P=id=>[...posts(),...ASK].find(p=>p.id===id);
const kn=n=>n<1000?String(n):n1(n/1000).replace(',0','')+' Tsd.', home=p=>T(p.tour)?.geo===GEO;
const spotOf=(p,q=p.shots[0])=>{const t=T(p.tour);return at(t,(q.f||0)*t.len)}, where=p=>spotOf(p);
const n1=(v,d=1)=>v.toLocaleString('de',{minimumFractionDigits:d,maximumFractionDigits:d}), n0=v=>Math.round(v).toLocaleString('de');
const dur=m=>{m=Math.round(m/5)*5;return (m/60|0)+':'+String(m%60).padStart(2,'0')+' h'};
const ago=p=>{const h=p.at?(Date.now()-p.at)/36e5:p.ago;return h<.02?'gerade eben':h<1?`vor ${Math.max(1,Math.round(h*60))} Min.`:h<12?`vor ${Math.round(h)} Std.`:h<36?'gestern':`vor ${Math.round(h/24)} Tagen`};
const av=u=>`<span class="av" style="background:${USERS[u][1]}" aria-hidden="true">${USERS[u][0].split(' ').map(w=>w[0]).join('')}</span>`;
const pic=q=>q.photo?`<img src="${esc(q.photo)}" alt="Foto von unterwegs">`:(f=>f?`<img loading="lazy" src="${esc(f.src)}" alt="${esc(f.alt)}">`:scene(q.scene))(photoOf(q.scene)), img=p=>pic(p.shots[0]);
const chips=c=>`<div class="conds">${c.map(([s,w])=>`<span class="cd ${w?'w':''}">${esc(s)}</span>`).join('')}</div>`;
const names=l=>l.map(first).join(', ').replace(/, ([^,]*)$/,' und $1');
const near=t=>posts().filter(p=>{if(p.tour===t.id)return true;if(T(p.tour).geo!==t.geo)return false;const w=where(p);return nearest(t.pts,w.x,w.y).d*t.geo.M<63}).sort((a,b)=>(a.at?0:a.ago)-(b.at?0:b.ago));
const rating=t=>S.rate[t.id]?(t.rate*t.n+S.rate[t.id])/(t.n+1):t.rate;
const frame=t=>t.fr||=(()=>{const X=t.pts.map(p=>p[0]),Y=t.pts.map(p=>p[1]),a=Math.min(...X),b=Math.min(...Y),w=Math.max(...X)-a,h=Math.max(...Y)-b,k=40/Math.max(w,h);return p=>[(p[0]-a)*k+(52-w*k)/2,(p[1]-b)*k+(52-h*k)/2]})();
const dotAt=(t,f)=>{const q=at(t,f*t.len);return[...frame(t)([q.x,q.y]).map(v=>v.toFixed(1)),q.e]};
function shape(t,f){const k=frame(t),d=f===undefined?0:dotAt(t,f);
 return `<svg class="shape" viewBox="0 0 52 52" aria-hidden="true"><path d="M${t.pts.filter((_,i)=>i%6===0).map(p=>k(p).map(v=>v.toFixed(1)).join(' ')).join('L')}"/>${d?`<circle cx="${d[0]}" cy="${d[1]}" r="5"/>`:''}</svg>`}
const facts=t=>`${n1(t.km)}&nbsp;km, ${n0(t.up)}&nbsp;Hm, ${dur(t.min).replace(' ','&nbsp;')}`;
const stats=l=>`${l.map(([v,f,s])=>`<div><b>${f(v)}</b><span>${s}</span></div>`).join('')}`;
const countUp=(box,l)=>{if(fresh)box.querySelectorAll('b').forEach((b,i)=>FX.count(b,l[i][0],l[i][1]))};
const hm=m=>dur(m).replace(' h','');
const strip=t=>`<button class="strip" data-go="tour-${t.id}">${shape(t)}<span><b>${t.name}</b><span class="dim">${t.off?'Offiziell, ':''}${facts(t)}</span></span>${ic('next')}</button>`;
const vid=q=>{const f=photoOf(q.scene);return f?.clip?`<video muted loop playsinline preload="none" poster="${esc(f.src)}" aria-label="${esc(f.alt)}"><source src="${esc(f.clip)}.mp4" type="video/mp4"><source src="${esc(f.clip)}.webm" type="video/webm"></video>`:''};
const slide=q=>`<div class="pic">${pic(q)}${vid(q)}</div>`;
const card=p=>{const t=T(p.tour),q=p.shots[0],many=p.shots.length>1,on=S.liked[p.id],sv=S.saved[p.tour];return `<article class="card" data-post="${p.id}"><div class="car"><div class="sl" tabindex="0" role="group" aria-label="${p.shots.length} ${many?'Bilder':'Bild'}">${p.shots.map(slide).join('')}</div><div class="scrim"></div>
 ${many?`<div class="segs" aria-hidden="true">${p.shots.map((_,i)=>`<i style="--p:${i?0:1}"></i>`).join('')}</div>`:''}
 <div class="by g on-pic">${av(p.u)}<span><b>${USERS[p.u][0]}</b><span>${ago(p)}${p.mit?.length?', mit '+names(p.mit):''}${p.priv?', nur für Freunde':''}</span></span></div>
 ${p.u!=='ich'&&!S.follow[p.u]?`<button class="fo g on-pic" data-act="follow" data-id="${p.u}">Folgen</button>`:''}
 ${many?`<button class="ar p g on-pic" data-act="turn" data-v="-1" aria-label="Voriges Bild">${ic('left')}</button><button class="ar n g on-pic" data-act="turn" data-v="1" aria-label="Nächstes Bild">${ic('next')}</button>`:''}
 <div class="base"><button class="ttl" data-go="tour-${t.id}"><b>${t.name}</b><span>${facts(t)}</span></button><button class="spot g on-pic" data-act="spot" data-id="${t.id}" data-f="${q.f}" aria-label="Stelle auf der Tour zeigen">${shape(t,q.f)}<b>km ${n1(q.f*t.km)}</b><span>${n0(spotOf(p,q).e)} m</span></button></div></div>
 <div class="acts"><button data-act="like" data-id="${p.id}" class="${on?'on':''}" aria-pressed="${!!on}" aria-label="Gefällt mir">${ic('heart')}<span>${kn(p.likes+(on?1:0))}</span></button><button data-act="talk" data-id="${p.id}" aria-label="Kommentare">${ic('say')}${p.c.length+(S.say[p.id]||[]).length}</button><button class="r sv ${sv?'on':''}" data-act="save" data-id="${p.tour}" aria-pressed="${!!sv}">${ic('save')}<span>${sv?'Gemerkt':'Merken'}</span></button></div>
 ${p.text?`<p class="txt">${esc(p.text)}</p>`:''}${p.cond.length?chips(p.cond):''}</article>`};
// Beitrag im Vollbild: Bild oder Video füllt alles, unten hängt immer die Route
const reel=p=>{const t=T(p.tour),q=p.shots[0],many=p.shots.length>1,on=S.liked[p.id],sv=t&&S.saved[t.id],f=photoOf(q.scene),fr=S.frag[p.id];return `<article class="rl" data-post="${p.id}"><div class="car"><div class="sl" tabindex="0" role="group" aria-label="${many?p.shots.length+' Bilder':vid(q)?'Video':'Bild'}">${p.shots.map(slide).join('')}</div><div class="scrim"></div>${many?`<div class="segs" aria-hidden="true">${p.shots.map((_,i)=>`<i style="--p:${i?0:1}"></i>`).join('')}</div>`:''}<span class="hold" aria-hidden="true">${ic('play')}</span></div>
 <div class="rail"><button data-act="like" data-id="${p.id}" class="${on?'on':''}" aria-pressed="${!!on}" aria-label="Gefällt mir">${ic('heart')}<span>${kn(p.likes+(on?1:0))}</span></button><button data-act="talk" data-id="${p.id}" aria-label="Kommentare">${ic('say')}<span>${p.c.length+(S.say[p.id]||[]).length}</span></button>${t?`<button class="sv ${sv?'on':''}" data-act="save" data-id="${t.id}" aria-pressed="${!!sv}" aria-label="Tour merken">${ic('save')}<span>${sv?'Gemerkt':'Merken'}</span></button>`:''}<button data-act="share" data-id="${p.id}" aria-label="Teilen">${ic('send')}<span>Teilen</span></button></div>
 <div class="foot"><div class="wer">${av(p.u)}<span><b>${USERS[p.u][0]}</b><span>${ago(p)}${p.mit?.length?', mit '+names(p.mit):''}${p.priv?', nur für Freunde':''}</span></span>${p.u!=='ich'&&!S.follow[p.u]?`<button data-act="follow" data-id="${p.u}">Folgen</button>`:''}</div>
 ${p.text?`<p>${esc(p.text)}</p>`:''}${p.cond.length?`<div class="zu">${p.cond.slice(0,2).map(([x,w])=>`<span class="cd ${w?'w':''}">${esc(x)}</span>`).join('')}</div>`:''}${f?.clip?`<p class="cc">Video: ${esc(f.by)}, ${esc(f.lic)}</p>`:''}
 ${t?`<button class="route g on-pic spot" data-act="spot" data-id="${t.id}" data-f="${q.f}">${shape(t,q.f)}<span><span>${t.wo}</span><b>${t.name}</b><span>${facts(t)}</span></span><i>${ic('next')}</i></button>`
 :`<button class="route g on-pic" data-act="ask" data-id="${p.id}"><span class="qm">?</span><span><span>Route gesucht</span><b>Kennst du den Ort?</b><span class="fn">${p.frag+(fr?1:0)} wollen es wissen</span></span><i>${ic('next')}</i></button>`}</div></article>`};
const avs=l=>`<span class="avs">${l.map(av).join('')}</span>`;

/* Verabredungen. Antworten der Freunde sind simuliert. */
const days=()=>{const l=[],d=new Date();d.setHours(12,0,0,0);while(l.length<4){d.setDate(d.getDate()+1);if([0,6].includes(d.getDay()))l.push(d.getTime())}return l};
const dayName=(d,o={weekday:'long',day:'numeric',month:'long'})=>new Date(d).toLocaleDateString('de',o);
const planCard=p=>`<div class="plan"><h3>${T(p.tour).name}</h3><p class="dim">${dayName(p.day)}, ${p.time} Uhr</p><div class="avs">${av('ich')}${p.who.map(av).join('')}<span>${p.by?`${first(p.by)} lädt dich ein`:p.yes?`${names(p.who)} ${p.who.length>1?'sind':'ist'} dabei`:'Einladung verschickt'}</span></div><div class="row">${p.by?`<button class="btn" data-act="join">Zusagen</button><button class="btn q" data-act="nope">Absagen</button>`:`<button class="btn" data-act="together" data-id="${p.id}">Losgehen</button><button class="btn q" data-act="cancel" data-id="${p.id}">Absagen</button>`}</div></div>`;
const invite=()=>S.inv?null:{id:'inv',tour:'neureuth',who:['mira'],by:'mira',day:days()[0],time:'9:00'};
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const plans=()=>[invite(),...S.plans.filter(p=>p.day>=today())].filter(Boolean);

let map=null, run=null, draft=null, route='', timer=0, hist=[], F={q:'',sport:'',diff:'',off:false,sel:'neureuth',mode:'touren'}, focus=null;
const killMap=()=>{map?.stop();map=null};
const pinOf=p=>{const w=where(p),q=p.shots[0];let i;if(q.photo){i=new Image();i.src=q.photo}else i=sceneImg(q.scene);return{id:p.id,x:w.x,y:w.y,img:i,warn:p.cond.some(c=>c[1])}};
const ROUTE='#f2583c', edge=()=>isDark()?'#0c0f12':'#fff';
const stroke=(t,main=1)=>({id:t.id,pts:t.pts,w:main?5:2.5,col:main?ROUTE:isDark()?'#8d97a0':'#69727b',edge:main?edge():''});
const mark=k=>{if(!S.done[k]){S.done[k]=1;keep();signs()}};
let tt;const toast=s=>{const e=$('#toast');e.textContent=s;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2600)};

const VIEWS={
 feed(){
  const zeit=(a,b)=>(b.at||0)-(a.at||0)||a.ago-b.ago, pub=S.mine.filter(p=>!p.priv);
  const l=S.tab==='alle'?[...pub,...ALLE.map(P)]:S.tab==='region'?[...pub,...POSTS].filter(home).sort(zeit):posts().filter(p=>p.u==='ich'||S.follow[p.u]).sort(zeit);
  view.classList.add('feed'); view.innerHTML=`<header><button class="rb g on-pic" data-act="find" aria-label="Wo ist das? Route zu einem Video finden">${ic('find')}</button><div class="seg g on-pic" id="ftab"><i class="blob"></i>${[['alle','Alle'],['region','Tegernsee'],['freunde','Freunde']].map(([k,s])=>`<button data-act="tab" data-id="${k}" aria-pressed="${S.tab===k}">${s}</button>`).join('')}</div></header>${l.map(reel).join('')||'<div class="rl leer"><p>Noch nichts da. Unter „Alle“ findest du Leute zum Folgen.</p></div>'}`;
  FX.blob($('#ftab'),FEEDS.indexOf(S.tab)); watch(view);
 },
 entdecken(){
  view.classList.add('full');
  view.innerHTML=`<div class="map ex-map"><canvas></canvas><div class="over"><label class="g">${ic('find')}<input type="search" id="q" placeholder="Tour, Gipfel oder Ort" aria-label="Suchen" value="${esc(F.q)}"></label><div class="scroll" id="filters"></div></div>${zoomers}<div class="under"><div class="seg g" id="mode"></div><div class="deck" id="hits"></div></div><span class="src">© OpenStreetMap</span></div>`;
  map=new MapView(view.querySelector('canvas'),{drag:1,top:136,bottom:300,tour:id=>{F.sel=id;F.mode='touren';hits(true)},pin:id=>openPost(id)}); hits();
  let q; $('#hits').addEventListener('scroll',()=>{clearTimeout(q);q=setTimeout(()=>{const d=$('#hits');if(!d||F.mode!=='touren')return;const c=[...d.children].sort((x,y)=>Math.abs(x.offsetLeft-d.scrollLeft-16)-Math.abs(y.offsetLeft-d.scrollLeft-16))[0];const e=d.scrollLeft+d.clientWidth>=d.scrollWidth-4&&d.scrollLeft>4?d.lastElementChild:c;if(e?.dataset.t&&e.dataset.t!==F.sel){F.sel=e.dataset.t;lines()}},120)});
 },
 tour(id){
  const t=T(id); if(!t) return go('feed'); watch(); const l=near(t), c=l.flatMap(p=>p.cond.map(k=>[p,k])).slice(0,3);
  const q=hero?.id===id?hero.q:l[0]?.shots[0]||{scene:'see8'}, st=[[t.km,n1,'km'],[t.up,n0,'Hm bergauf'],[t.min,hm,'Stunden'],[t.top,n0,'m höchster']];
  view.classList.add('solo');
  view.innerHTML=`<div class="hero"><div class="hero-img pic">${pic(q)}${vid(q)}</div><div class="scrim"></div><button class="rb back g on-pic" data-act="back" aria-label="Zurück">${ic('back')}</button><button class="rb save g on-pic ${S.saved[id]?'on':''}" data-act="save" data-id="${id}" aria-label="Tour merken" aria-pressed="${!!S.saved[id]}">${ic('save')}</button>
  <div class="in"><p>${t.wo}<br>${t.sport}, ${t.diff.toLowerCase()}, ${n1(rating(t))} von 5 Sternen (${t.n+(S.rate[id]?1:0)})</p><h2>${t.name}</h2><div class="stats g on-pic" id="hst">${stats(st)}</div></div></div>
  <h3 class="s">Wie ist es dort gerade?</h3><section class="now">${c.map(([p,k])=>`<button data-act="post" data-id="${p.id}"><span class="cd ${k[1]?'w':''}">${esc(k[0])}</span><span>${first(p.u)}, ${ago(p)}</span></button>`).join('')||'<p>Noch keine Meldung. Sei die erste Person.</p>'}</section>
  <h3 class="s">Der Weg</h3><div class="mapcard" id="way" style="margin-top:0"><div class="map"><canvas role="img" aria-label="Karte mit dem Verlauf der Tour"></canvas><span class="src">© OpenStreetMap</span></div><div class="prof"><svg id="prof" aria-hidden="true"></svg><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="Position auf der Tour"></div><p class="ex" id="ptxt">Streiche über das Profil, um die Stelle auf der Karte zu sehen.</p></div>
  <h3 class="s">Erlebt auf dieser Tour</h3><div class="reel">${l.map(p=>`<button data-act="post" data-id="${p.id}"><span class="pic">${img(p)}</span><b>${USERS[p.u][0]}</b><span class="dim">bei km ${n1(kmOn(t,p))}</span></button>`).join('')||'<p class="dim">Noch keine Beiträge.</p>'}</div>
  <h3 class="s">Deine Bewertung</h3><div class="stars" style="padding:0 8px 10px">${starBtns('rate',S.rate[id]||0,id)}</div><p class="ex">${t.off?'Offizielle Tour':'Community-Tour'}, ${esc(t.by)}. Verlauf aus echten Wegen berechnet. Beiträge, Zustände und Bewertungen sind Beispiele, bitte nicht zur Tourenplanung nutzen.</p>
  <div class="cta g"><button class="btn hot" data-act="start" data-id="${id}">${ic('rec')}Starten</button><button class="btn q" data-act="plan" data-id="${id}">${ic('group')}Gemeinsam</button></div>`;
  watch(view); countUp($('#hst'),st);
  const m=map=new MapView(view.querySelector('.mapcard canvas'),{geo:t.geo}); m.lines=[stroke(t)]; m.pins=l.map(pinOf); m.fit(t.pts,42);
  const base=m.pins; profile(t,l); const show=f=>{const a=at(t,f*t.len);m.pins=[...base,{x:a.x,y:a.y,col:ROUTE}];m.paint();profile(t,l,f);$('#ptxt').textContent=`Bei km ${n1(f*t.km)} auf ${n0(a.e)} m`};
  $('#scrub').addEventListener('input',e=>show(e.target.value/1000));
  if(focus!==null){$('#scrub').value=focus*1000;show(focus);focus=null;const v=view;setTimeout(()=>v.scrollTo({top:v.querySelector('.mapcard').offsetTop-70,behavior:FX.calm()?'instant':'smooth'}),FX.calm()?0:520)}
  else if(fresh){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){m.lines[0].t0=performance.now();m.paint();io.disconnect()}},{threshold:.4});io.observe(m.c)} // Route zeichnet sich, sobald die Karte sichtbar wird
  mark('tour');
 },
 los(){
  const l=[...new Set([...Object.keys(S.saved).filter(k=>S.saved[k]),'neureuth','seerunde'])].map(T).filter(Boolean), pl=plans();
  view.innerHTML=`<header class="top"><h2>Losgehen</h2></header><div class="pad" style="padding-top:0"><p>Zeichne einfach auf. Danach erkennt die App, welche Tour du gegangen bist.</p><div class="row" style="margin-top:18px"><button class="btn hot" data-act="start" data-id="">${ic('rec')}Frei aufzeichnen</button></div></div><h3 class="s" style="padding-top:6px">Verabredungen</h3>${pl.map(planCard).join('')||'<p class="none" style="padding-top:0">Noch keine. Öffne eine Tour und tippe auf „Gemeinsam“.</p>'}<h3 class="s">Einer Tour folgen</h3><div class="list">${l.map(strip).join('')}</div>`;
 },
 profil(){
  const s=S.mine.reduce((a,p)=>({km:a.km+p.km,up:a.up+p.up}),{km:0,up:0}), sv=Object.keys(S.saved).filter(k=>S.saved[k]).map(T).filter(Boolean);
  view.innerHTML=`<header class="top"><h2>Dein Profil</h2></header><div class="pad" style="padding-top:0"><div class="stats" style="margin-top:0"><div><b>${S.mine.length}</b><span>Beiträge</span></div><div><b>${n1(s.km)}</b><span>km geteilt</span></div><div><b>${n0(s.up)}</b><span>Hm geteilt</span></div><div><b>${Object.values(S.follow).filter(Boolean).length}</b><span>gefolgt</span></div></div></div>
  ${S.mine.length?`<div class="grid3">${S.mine.map(p=>`<button class="pic" data-act="post" data-id="${p.id}" aria-label="Beitrag öffnen">${img(p)}</button>`).join('')}</div>`:'<p class="none">Dein erster Beitrag entsteht nach deiner ersten Tour.</p>'}
  <h3 class="s">Gemerkte Touren</h3><div class="list">${sv.map(strip).join('')||'<p class="none">Noch keine gemerkt.</p>'}</div><h3 class="s">Leute</h3>${Object.keys(USERS).filter(u=>u!=='ich').map(u=>`<div class="who">${av(u)}<div><b>${USERS[u][0]}</b><span>${(n=>n+(n===1?' Beitrag':' Beiträge'))(POSTS.filter(p=>p.u===u).length)}</span></div><button class="fol" data-act="follow" data-id="${u}" aria-pressed="${!!S.follow[u]}">${S.follow[u]?'Gefolgt':'Folgen'}</button></div>`).join('')}<p class="ex" style="padding-top:20px">Karte: © OpenStreetMap-Mitwirkende, Overture Maps, Terrain Tiles. Personen und Beiträge sind Beispiele. <button class="lnk" data-act="credits">Fotos und Videos: Namen und Lizenzen</button></p><div class="pad" style="padding-top:0"><button class="btn q" style="width:100%" data-act="reset">Prototyp zurücksetzen</button></div>`;
 },
 unterwegs(){ if(!run) return go('los'); navView(); },
 teilen(){ if(!draft) return go('feed'); shareView(); }
};
const zoomers=`<div class="zoom"><button class="rb g" data-act="zin" aria-label="Vergrößern">${ic('plus')}</button><button class="rb g" data-act="zout" aria-label="Verkleinern">${ic('minus')}</button></div>`;
const kmOn=(t,p)=>{if(p.tour===t.id)return p.shots[0].f*t.km;const w=where(p);return t.cum[nearest(t.pts,w.x,w.y).i]/t.len*t.km};
const starBtns=(act,v,id='')=>[1,2,3,4,5].map(i=>`<button data-act="${act}" data-v="${i}" data-id="${id}" class="${i<=v?'y':''}" aria-label="${i} ${i>1?'Sterne':'Stern'}" aria-pressed="${i===v}">${ic('star')}</button>`).join('');
function found(){
  const q=F.q.trim().toLowerCase(), hit=s=>s.toLowerCase().includes(q);
  return TOURS.filter(t=>t.geo===GEO&&(!F.off||t.off)&&(!F.sport||t.sport===F.sport)&&(!F.diff||t.diff===F.diff)&&(!q||hit(t.name)||hit(t.sport)||GEO.pois.some(([n,x,y])=>hit(n)&&nearest(t.pts,x,y).d<9)||near(t).some(p=>hit(p.text))));
}
function hits(jump){
  $('#filters').innerHTML=[['off','Offiziell',F.off],...['Wandern','Mountainbike','Radtour'].map(s=>['sport',s,F.sport===s]),...['Leicht','Mittel','Schwer'].map(s=>['diff',s,F.diff===s])].map(([k,s,on])=>`<button class="f g" data-act="filter" data-k="${k}" data-id="${s}" aria-pressed="${on}">${s}</button>`).join('');
  const l=found(), ps=posts().filter(p=>l.some(t=>t.id===p.tour)), tm=F.mode==='touren'; if(!l.some(t=>t.id===F.sel)) F.sel=l[0]?.id;
  $('#mode').innerHTML='<i class="blob"></i>'+[['touren',`${l.length} ${l.length===1?'Tour':'Touren'}`],['posts',`${ps.length} ${ps.length===1?'Beitrag':'Beiträge'}`]].map(([m,s])=>`<button data-act="mode" data-id="${m}" aria-pressed="${F.mode===m}">${s}</button>`).join(''); FX.blob($('#mode'),tm?0:1);
  $('#hits').innerHTML=(tm?l.map(t=>{const p=near(t)[0],k=p?.cond[0];return `<button class="g" data-go="tour-${t.id}" data-t="${t.id}"><span class="pic">${p?img(p):pic({scene:'see8'})}</span><span><b>${t.name}</b><span class="dim">${n1(t.km)} km, ${n0(t.up)} Hm, ${dur(t.min)}</span>${k?`<span class="cd ${k[1]?'w':''}">${esc(k[0])}</span>`:''}</span></button>`})
   :ps.map(p=>`<button class="g" data-act="post" data-id="${p.id}"><span class="pic">${img(p)}</span><span><b>${USERS[p.u][0]}</b><span class="dim">${T(p.tour).name}</span><span class="dim">${ago(p)}</span></span></button>`)).join('')||'<p class="none g">Nichts gefunden. Versuche einen anderen Ort oder nimm Filter heraus.</p>';
  const d=$('#hits'), c=tm&&d.querySelector(`[data-t="${F.sel}"]`); document.querySelectorAll('#hits>.g,#filters>.g').forEach(FX.lens); d.scrollLeft=c?c.offsetLeft-16:0; map.moved=false; lines();
}
function lines(){
  const l=found(), tm=F.mode==='touren', s=T(F.sel);
  map.lines=[...l.filter(t=>t!==s||!tm).map(t=>stroke(t,0)),...(tm&&s?[{...stroke(s),t0:map.sel!==s.id?performance.now():0}]:[])]; map.sel=tm?s?.id:'';
  map.pins=(tm?(s?near(s):[]):posts().filter(p=>l.some(t=>t.id===p.tour))).map(pinOf);
  if(tm&&s) map.fit(s.pts,46,350,1); else if(l.length) map.fit(l.flatMap(t=>t.pts),30,310,1); map.paint();
}
function profile(t,l,f){
  const s=$('#prof'), w=s.clientWidth||360, h=120, lo=Math.min(...t.ele), hi=Math.max(t.max,lo+150), X=i=>t.cum[i]/t.len*w, Y=e=>94-(e-lo)/(hi-lo)*76;
  const d=t.ele.map((e,i)=>X(i).toFixed(1)+' '+Y(e).toFixed(1)).join('L'), a=f!==undefined&&at(t,f*t.len);
  s.innerHTML=`<path d="M0 98L${d}L${w} 98Z" fill="var(--acc)" fill-opacity=".15"/><path d="M${d}" fill="none" stroke="var(--acc)" stroke-width="2.2" stroke-linejoin="round"/>${l.map(p=>{const k=kmOn(t,p)/t.km,q=at(t,k*t.len);return`<circle cx="${k*w}" cy="${Y(q.e)}" r="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`}).join('')}${a?`<path d="M${f*w} 0V98" stroke="var(--ink)" stroke-width="2"/><circle cx="${f*w}" cy="${Y(a.e)}" r="8" fill="var(--acc)" stroke="var(--bg)" stroke-width="3"/>`:''}<text x="0" y="116">0 km</text><text x="${w}" y="116" text-anchor="end">${n1(t.km)} km</text><text x="0" y="12">${n0(t.top)} m</text>`;
}

/* Aufzeichnen und Navigieren (GPS simuliert) */
function start(id,mates=[]){
  const free=!id, t=T(id||'riederstein');
  run={t,free,mates:mates.map((u,i)=>({u,d:[8,-13,15,-6][i%4],i})),s:0,pts:[],off:0,side:0,shots:[],seen:{},paused:false,fast:1,follow:true,last:0,wob:Math.random()*9}; go('unterwegs'); mark('los');
}
const gps=()=>{const r=run,a=at(r.t,r.s),L=Math.hypot(a.dx,a.dy)||1,j=Math.sin(r.s*.9+r.wob)*.35+r.side;return{x:a.x-a.dy/L*j,y:a.y+a.dx/L*j,e:a.e,a:Math.atan2(a.dy,a.dx)+Math.PI/2}};
function navView(){
  const r=run; view.classList.add('full');
  view.innerHTML=`<div class="go"><div class="map"><canvas></canvas><div class="lead g" id="lead" role="status"></div><div class="mates" id="mates">${r.mates.map(m=>`<span class="g"><i style="background:${USERS[m.u][1]}"></i> </span>`).join('')}</div>${zoomers.replace('</div>',`<button class="rb g" data-act="center" aria-label="Auf Position zentrieren">${ic('aim')}</button></div>`)}<span class="src">© OpenStreetMap</span></div><div class="dock"><div id="pop"></div><div class="dash g"><div class="stats" id="st"></div><div class="prog" ${r.free?'hidden':''}><i id="pg"></i></div><div class="row"><button class="btn q" data-act="pause" id="pb"></button><button class="btn" data-act="shot">${ic('cam')}Foto</button><button class="btn end" data-act="finish">Beenden</button></div><div class="sim"><span>GPS simuliert</span><button data-act="ff">Vorspulen</button>${r.free?'':'<button data-act="astray">Falsch abbiegen</button>'}</div></div></div></div>`;
  map=new MapView(view.querySelector('canvas'),{drag:1,geo:r.t.geo,bottom:240,move:()=>{r.follow=false},pin:openPost}); map.z=1.9*r.t.geo.M/GEO.M; map.moved=true;
  r.near=near(r.t).filter(p=>p.u!=='ich').map(p=>({p,s:kmOn(r.t,p)/r.t.km*r.t.len})); r.pins=r.near.map(n=>pinOf(n.p)); pauseLabel(); r.last=0; const my=r; const loop=ts=>{ if(run!==my||route!=='unterwegs')return; tick(ts); requestAnimationFrame(loop)}; requestAnimationFrame(loop);
}
const pauseLabel=()=>{$('#pb').innerHTML=run.paused?ic('play')+'Weiter':ic('pause')+'Pause'};
function tick(ts){
  const r=run,t=r.t,dt=r.last?Math.min(.1,(ts-r.last)/1000):0; r.last=ts;
  if(!r.paused&&!open){
    if(r.off>0){r.off-=dt;r.side+=((r.off>2?142/t.geo.M:0)-r.side)*Math.min(1,dt*1.6)}else r.side*=1-Math.min(1,dt*2);
    if(ts>r.fastEnd)r.fast=1;
    r.s=Math.min(t.len,r.s+dt*t.len/75*r.fast);
  }
  const g=gps(),lp=r.pts[r.pts.length-1]; if(!lp||Math.hypot(lp[0]-g.x,lp[1]-g.y)>1.1) r.pts.push([g.x,g.y,g.e]);
  map.lines=[...(r.free?[]:[{id:'',pts:t.pts,w:6,col:ROUTE,edge:edge()}]),{pts:r.pts,w:3.5,col:isDark()?'#f3f5f6':'#11151a',edge:r.free?edge():''}];
  const nr=nearest(t.pts,g.x,g.y),off=nr.d*t.geo.M,lost=!r.free&&off>60; if(lost)map.lines.push({pts:[[g.x,g.y],t.pts[nr.i]],w:3,col:isDark()?'#fff':'#11151a',dash:[4,7]});
  // Freunde laufen mit etwas Abstand mit, zur Mitte macht die hintere Person eine Pause
  const mates=r.mates.map(m=>{const pause=m.d<0?22*Math.exp(-(((r.s/t.len-.45)/.07)**2)):0,s=clamp(r.s+(m.d+Math.sin(r.s*.05+m.i)*3)*Math.min(1,r.s/25)-pause,0,t.len),q=at(t,s);return{...m,s,x:q.x,y:q.y,gap:(s-r.s)/t.len*t.km*1000}});
  map.pins=[...r.pins,...r.shots.map(q=>({x:q.x,y:q.y,col:'#fff'})),...mates.map(m=>({x:m.x,y:m.y,txt:first(m.u)[0],col:USERS[m.u][1]})),{x:g.x,y:g.y,me:1,a:g.a}]; if(r.follow){const dy=(($('.dash')?.offsetHeight||0)/2-40)/map.z;map.x+=(g.x-map.x)*(r.cam?.16:1);map.y+=(g.y+dy-map.y)*(r.cam?.16:1);r.cam=1;map.lim()} map.paint();
  if(ts-(r.ui||0)<200&&r.s<t.len) return; r.ui=ts;
  const f=r.s/t.len,km=f*t.km,ld=$('#lead'); let html;
  if(lost){html=`<b>${n0(Math.round(off/10)*10)} m neben der Route</b><span>Folge der gestrichelten Linie zurück</span>`;r.lost=1}
  else if(r.free) html=`<b>Aufzeichnung läuft</b><span>${n0(g.e)} m Höhe, ohne geplante Tour</span>`;
  else{const nx=stopsOf(t).find(p=>p[1]>r.s+1);html=nx?`<b>${esc(nx[0])}</b><span>in ${n1((nx[1]-r.s)/t.len*t.km)} km, ${n0(t.geo.peaks.find(p=>p[0]===nx[0])?.[1]||at(t,nx[1]).e)} m Höhe</span>`:`<b>Ziel</b><span>in ${n1(t.km-km)} km</span>`}
  const hd=html.split('<span>');if(ld.dataset.h!==hd[0]&&!(lost&&ld.classList.contains('off'))){ld.dataset.h=hd[0];ld.innerHTML=html}else if(ld.dataset.v!==html){ld.firstChild.innerHTML=hd[0].slice(3,-4);ld.lastChild.innerHTML=hd[1].slice(0,-7)} ld.dataset.v=html; ld.classList.toggle('off',lost);
  mates.forEach((m,i)=>{const g=Math.round(m.gap/10)*10,s=$('#mates').children[i];s.lastChild.data=`${first(m.u)} ${Math.abs(g)<30?'bei dir':`${n0(Math.abs(g))} m ${g>0?'voraus':'zurück'}`}`});
  const st=[[n1(km),r.free?'km':'von '+n1(t.km)+' km'],[(f*t.min/60|0)+':'+String(Math.floor(f*t.min%60)).padStart(2,'0'),'Stunden'],[n0(climb(r.pts)),'Hm bergauf'],[n0(g.e),'m Höhe']];
  $('#st').innerHTML=st.map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join(''); $('#pg').style.width=(r.free?0:f*100)+'%';
  const n=r.near.find(n=>!r.seen[n.p.id]&&Math.abs(n.s-r.s)<t.len*.02);
  if(n){r.seen[n.p.id]=1;$('#pop').innerHTML=`<button class="pop g" data-act="post" data-id="${n.p.id}"><span class="pic">${img(n.p)}</span><span><b>${USERS[n.p.u][0]} war hier, ${ago(n.p)}</b><p>${esc(n.p.text)}</p></span></button>`;FX.lens($('.pop'));r.popEnd=ts+7000;mark('post')}
  if(r.popEnd&&ts>r.popEnd&&!open){$('#pop').innerHTML='';r.popEnd=0}
  if(r.s>=t.len) finish();
}
const stopsOf=t=>t.stops||=t.geo.pois.flatMap(([n,x,y])=>{const k=nearest(t.pts,x,y);return k.d<9&&t.cum[k.i]>t.len*.04&&t.cum[k.i]<t.len*.96?[[n,t.cum[k.i]]]:[]}).sort((a,b)=>a[1]-b[1]);
function climb(p){let u=0,r=p[0]?.[2];for(const q of p){if(q[2]-r>5){u+=q[2]-r;r=q[2]}else if(r-q[2]>5)r=q[2]}return u}
// Beispielaufnahmen für die simulierte Kamera, passend zur Tour
const CAM={neureuth:['wald2','neu4','bau2'],riederstein:['wald3','rie4','bau3'],baumgarten:['wald2','bau3','rie4'],wallberg:['wald2','wal4','wal2'],hirschberg:['wald3','hir5','hir4'],seerunde:['see8','see7','see3'],aueralm:['wald3','mtb2','wald1']};
for(const k in WELT)CAM[k]=['c_'+k]; // außerhalb der Region gibt es nur das Video
const sceneAt=(t,i=0)=>CAM[t.id][i%CAM[t.id].length];
function shot(){const g=gps(),t=run.t;run.shots.push({scene:sceneAt(t,run.shots.length),x:g.x,y:g.y});toast(`Foto bei km ${n1(run.s/t.len*t.km)} gespeichert`)}

/* Aufgezeichnete Strecke mit allen bekannten Touren vergleichen (Toleranz rund 65 m) */
function match(track,geo){
  const len=p=>p.reduce((s,q,i)=>i?s+Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]):0,0), L=len(track);
  return TOURS.filter(t=>t.geo===geo).map(t=>{const on=track.filter(p=>nearest(t.pts,p[0],p[1]).d*geo.M<66).length/track.length, cov=t.pts.filter(p=>nearest(track,p[0],p[1]).d*geo.M<66).length/t.pts.length;
    return{t,on,cov:Math.min(cov,L/t.len),score:Math.min(on,cov,L/t.len,t.len/L)}}).sort((a,b)=>b.score-a.score||b.on-a.on)[0];
}
function finish(){
  const r=run; if(r.pts.length<12) return toast('Geh noch ein Stück, dann kannst du beenden.');
  const m=match(r.pts,r.t.geo), km=r.s/r.t.len*r.t.km, up=climb(r.pts), sh=r.shots.length?r.shots:(r.t.geo===GEO?[.25,.5,.8]:[.5]).map((f,i)=>{const h=r.pts[r.pts.length*f|0];return{scene:sceneAt(r.t,i),x:h[0],y:h[1]}});
  draft={m,km,up,min:r.s/r.t.len*r.t.min,track:r.pts,shots:sh,sel:sh.map((_,i)=>i),mit:r.mates.map(m=>m.u),text:'',cond:[],rate:0,priv:false,hide:true}; run=null; go('teilen'); mark('fertig');
}
const CONDS=[['Weg trocken'],['Gute Sicht'],['Hütte offen'],['Wenig los'],['Matschig',1],['Schnee',1],['Viel los',1],['Weg versperrt',1]];
function shareView(){
  const d=draft,m=d.m,full=m.score>=.85;
  const st=[[d.km,n1,'km'],[d.up,n0,'Hm bergauf'],[d.min,hm,'Stunden'],[full?m.t.top:Math.max(...d.track.map(p=>p[2])),n0,'m höchster']];
  view.classList.add('solo'); if(fresh)d.t0=performance.now()+350;
  view.innerHTML=`<div class="map" style="height:330px;border-radius:0 0 36px 36px"><canvas role="img" aria-label="Deine aufgezeichnete Strecke"></canvas><button class="rb save g" data-act="discard" aria-label="Verwerfen">${ic('x')}</button><span class="src">© OpenStreetMap</span></div>
  <div class="match">${full?'Geschafft. Tour erkannt':'Geschafft. Teilstück erkannt von'}<b>${m.t.name}</b>${full?`${Math.round(m.score*100)} % Übereinstimmung mit deiner Strecke`:`${Math.round(m.cov*100)} % der Tour gegangen`}</div>
  <div class="pad"><div class="stats" id="sst">${stats(st)}</div></div>
  <h3 class="s" style="padding-top:4px">Deine Bilder</h3><div class="pick" id="pick"></div><p class="ex">Antippen zum Auswählen, die Zahl zeigt die Reihenfolge. Aufgenommene Fotos kennen ihre Stelle auf der Tour, eigene setzt der Prototyp in die Mitte.</p>
  <div class="pad" style="padding-top:4px"><label class="lbl" for="txt" style="margin-top:6px">Wie war es?</label><textarea id="txt" rows="3" maxlength="400" placeholder="Was sollten andere wissen?">${esc(d.text)}</textarea>
  <span class="lbl">Wie ist es dort gerade?</span><div class="wrap" id="cd"></div>${d.mit.length?`<span class="lbl">Mit dabei</span><p>${names(d.mit)}</p>`:''}<span class="lbl">Tour bewerten</span><div class="stars" id="rs" style="margin-left:-10px"></div>
  <div style="margin-top:12px">${[['hide','Start und Ziel verbergen','Die ersten und letzten 400 m bleiben privat',d.hide],['priv','Nur für Freunde','Sonst erscheint er auch in „Alle“ und „Tegernsee“',d.priv],['strava','Auch zu Strava senden','Im Prototyp noch ohne Funktion',d.strava]].map(([k,a,b,v])=>`<label class="sw"><span>${a}<small>${b}</small></span><input type="checkbox" id="sw-${k}" data-sw="${k}" ${v?'checked':''}></label>`).join('')}</div></div>
  <div class="cta g"><button class="btn hot" data-act="publish">Beitrag teilen</button></div>`;
  map=new MapView(view.querySelector('canvas'),{plain:1,geo:m.t.geo}); trim(); map.fit(d.track,46); picks(); conds(); countUp($('#sst'),st);
  $('#txt').addEventListener('input',e=>{d.text=e.target.value});
}
function trim(){const d=draft,c=[0];d.track.forEach((p,i,a)=>{if(i)c.push(c[i-1]+Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1]))});const L=c[c.length-1],k=d.hide?Math.min(400/d.m.t.geo.M,L/4):0,p=d.track.filter((_,i)=>c[i]>=k&&c[i]<=L-k);
  map.lines=[{pts:p,w:5,col:ROUTE,edge:edge(),t0:d.t0}];map.pins=d.sel.map(i=>({x:d.shots[i].x,y:d.shots[i].y,col:'#fff'}));map.paint()}
function picks(){const d=draft,box=$('#pick'),y=box.scrollLeft;box.innerHTML=d.shots.map((s,i)=>{const n=d.sel.indexOf(i)+1;return `<button data-act="pick" data-v="${i}" aria-pressed="${n>0}" aria-label="Bild ${i+1}${n?', ausgewählt als Nummer '+n:''}"><span class="pic">${pic(s)}</span>${n?`<i>${n}</i>`:''}</button>`}).join('')+`<label>${ic('plus')}Eigene Fotos<input type="file" id="file" accept="image/*" multiple></label>`;box.scrollLeft=y;trim();
  $('#file').addEventListener('change',e=>{for(const f of [...e.target.files].slice(0,6)){const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{const k=Math.min(1,720/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);const h=d.track[d.track.length>>1];d.sel.unshift(d.shots.push({photo:c.toDataURL('image/jpeg',.75),x:h[0],y:h[1]})-1);URL.revokeObjectURL(u);if(draft===d&&route==='teilen'){picks();$('#pick').scrollLeft=1e4}};i.onerror=()=>toast('Dieses Bild lässt sich nicht öffnen.');i.src=u}})}
function conds(){const d=draft;$('#cd').innerHTML=CONDS.map(([s])=>`<button class="f" data-act="cond" data-id="${s}" aria-pressed="${d.cond.includes(s)}">${s}</button>`).join('');$('#rs').innerHTML=starBtns('drate',d.rate)}
function publish(){
  const d=draft,t=d.m.t; if(!d.sel.length) return toast('Wähle mindestens ein Bild aus.');
  const shots=d.sel.map(i=>{const s=d.shots[i];return{scene:s.scene,photo:s.photo||'',f:t.cum[nearest(t.pts,s.x,s.y).i]/t.len}});
  S.mine.unshift({id:'m'+Date.now(),u:'ich',tour:t.id,at:Date.now(),shots,mit:d.mit,cond:CONDS.filter(c=>d.cond.includes(c[0])),text:d.text.trim(),likes:0,c:[],km:d.km,up:d.up,priv:d.priv});
  if(d.rate)S.rate[t.id]=d.rate; draft=null; mark('teilen'); const ok=keep(); hist=[]; go('feed'); toast(ok?'Geteilt. Dein Beitrag hängt jetzt an der Tour.':'Geteilt, aber der Speicher ist voll. Nach dem Neuladen fehlt der Beitrag.');
}

/* Blätter von unten */
let opener=null, open=false, going=null;
const slideY=(el,from,to,ms,ease)=>el.animate([{transform:`translateY(${from})`},{transform:`translateY(${to})`}],{duration:ms,easing:ease,fill:'both'});
function sheet(html){
  const s=$('#sheet'),was=open; opener=document.activeElement; going?.cancel(); going=null; open=true; s.inert=false; s.style.transform='';
  s.innerHTML=`<div class="grab"><button class="rb g" data-act="close" aria-label="Schließen">${ic('x')}</button></div>`+html; s.hidden=$('#shade').hidden=false; phone.classList.add('sheeted'); s.scrollTop=0; s.querySelector('.grab button').focus({preventScroll:true});
  if(!was&&!FX.calm()){slideY(s,'105%','0',620,FX.soft).finished.then(a=>a.cancel(),()=>{});$('#shade').animate([{opacity:0},{opacity:1}],{duration:300})}
}
function closeSheet(y=0){eyes[1]?.disconnect();$('#sheet').querySelectorAll('video').forEach(v=>v.pause());
  if(!open) return; const s=$('#sheet'),sh=$('#shade'); open=false; s.inert=true; phone.classList.remove('sheeted'); opener?.isConnected&&opener.focus({preventScroll:true});
  const end=()=>{if(open)return;s.hidden=sh.hidden=true;s.innerHTML='';s.style.transform='';going?.cancel();going=null}; if(FX.calm()) return end();
  s.getAnimations().forEach(a=>a.cancel()); sh.animate([{opacity:1},{opacity:0}],{duration:260,fill:'both'}).finished.then(a=>{end();a.cancel()},()=>{});
  going=slideY(s,y+'px','108%',300,'cubic-bezier(.5,0,.9,.6)');
}
// Blatt am Griff nach unten ziehen
{let y0=null,y=0,t0=0;const s=$('#sheet');
 s.addEventListener('pointerdown',e=>{if(!e.target.classList.contains('grab'))return;y0=e.clientY;y=0;t0=e.timeStamp;e.target.setPointerCapture(e.pointerId)});
 s.addEventListener('pointermove',e=>{if(y0===null)return;const d=e.clientY-y0;y=d<0?d*.18:d;s.style.transform=`translateY(${y}px)`});
 const up=e=>{if(y0===null)return;y0=null;if(y>120||y/(e.timeStamp-t0+1)>.55)closeSheet(y);else{s.style.transform='';if(!FX.calm()&&y)slideY(s,y+'px','0',520,FX.spring).finished.then(a=>a.cancel(),()=>{})}};
 s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up)}
function openPost(id){const p=P(id);if(p){sheet(card(p));watch($('#sheet'),1);$('#sheet').dataset.p=id;$('#sheet').dataset.k='post';mark('post')}}
function talk(id){const p=P(id),l=[...p.c,...(S.say[id]||[]).map(s=>['ich',s])];sheet(`<h3 class="s" style="padding-top:0">Kommentare</h3>${l.map(([u,s])=>`<div class="cm">${av(u)}<div><b>${USERS[u][0]}</b><br>${esc(s)}</div></div>`).join('')||'<p class="none">Noch keine Kommentare.</p>'}<form class="say"><input type="text" id="cin" maxlength="200" placeholder="Kommentar schreiben" aria-label="Kommentar"><button class="btn">Senden</button></form>`);
  $('#sheet').dataset.k='talk'; $('#sheet form').addEventListener('submit',e=>{e.preventDefault();const v=$('#cin').value.trim();if(!v)return;(S.say[id]||=[]).push(v);keep();const o=opener;talk(id);opener=o;refresh(true)})}

function planSheet(id){
  const t=T(id),d=days(); mark('plan');
  sheet(`<h3 class="s" style="padding-bottom:4px">Gemeinsam losgehen</h3><p class="ex">${t.name}, ${n1(t.km)} km</p><form class="pad" style="padding-top:8px"><div class="ppl">${Object.keys(USERS).filter(u=>u!=='ich').sort((a,b)=>!!S.follow[b]-!!S.follow[a]).map((u,i)=>`<label>${av(u)}<b>${USERS[u][0]}</b><input type="checkbox" name="who" value="${u}" id="w-${u}" ${i<2?'checked':''}></label>`).join('')}</div><span class="lbl">Wann?</span><div class="wrap" id="pd">${d.map((x,i)=>`<button type="button" class="f" data-act="pday" data-v="${x}" aria-pressed="${!i}">${dayName(x,{weekday:'short',day:'numeric',month:'short'})}</button>`).join('')}</div><div class="wrap" id="pt" style="margin-top:8px">${['7:00','8:30','10:00','13:00'].map(x=>`<button type="button" class="f" data-act="pday" data-v="${x}" aria-pressed="${x==='8:30'}">${x}</button>`).join('')}</div><button class="btn" style="width:100%;margin-top:26px">Einladung senden</button></form><p class="ex" style="padding-bottom:0">Im Prototyp antworten deine Freunde automatisch.</p>`);
  $('#sheet form').addEventListener('submit',e=>{e.preventDefault();const who=[...e.target.querySelectorAll('[name=who]:checked')].map(x=>x.value);if(!who.length)return toast('Wähle mindestens eine Person aus.');
    const v=s=>$(s+' [aria-pressed=true]').dataset.v,p={id:'v'+Date.now(),tour:id,who,day:+v('#pd'),time:v('#pt'),yes:0};S.plans.unshift(p);keep();closeSheet();go('los');toast('Einladung verschickt');
    setTimeout(()=>{const q=S.plans.find(x=>x.id===p.id);if(!q)return;q.yes=1;keep();if(route==='los')refresh();toast(`${names(who)} ${who.length>1?'haben':'hat'} zugesagt`)},2800)});
}

const STEPS=[['post','Durch den Feed wischen'],['tour','Route zum Video öffnen'],['plan','Freunde einladen'],['los','Tour starten und folgen'],['fertig','Ankommen, Tour wird erkannt'],['teilen','Beitrag teilen']];
function signs(){$('#signs').innerHTML=STEPS.map(([k,s])=>`<button data-step="${k}" class="${S.done[k]?'d':''}">${s}</button>`).join('')}
function step(k){
  if(k==='post'){S.tab='alle';go('feed')} if(k==='tour')go('tour-saeuling'); if(k==='plan'){go('tour-hirschberg');planSheet('hirschberg')} if(k==='los')start('hirschberg',['lena','jonas']);
  if(k==='fertig'||k==='teilen'){ if(draft)return go('teilen'); if(!run||run.free)start('hirschberg',['lena','jonas']); const r=run,t=r.t; for(;r.s<t.len;r.s=Math.min(t.len,r.s+1.2)){const g=gps();r.pts.push([g.x,g.y,g.e]);} finish(); }
}
const ORDER=['feed','entdecken','los','profil'];
function tabs(){const box=$('#tabs'),i=ORDER.indexOf(route);if(!box.children.length)box.innerHTML='<i class="blob"></i>'+[['feed','feed','Feed'],['entdecken','map','Entdecken'],['los','rec','Los'],['profil','me','Profil']].map(([r,i,s])=>`<button data-go="${r}">${ic(i)}${s}</button>`).join('');
  box.querySelectorAll('button').forEach((b,k)=>k===i?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')); box.classList.toggle('away',i<0); box.classList.toggle('on-pic',route==='feed'); if(i>=0)FX.blob(box,i)}
let hero=null, came=null, origin=null;
// Merkt sich das angetippte Bild, damit es auf der Tourenseite an seinen Platz fliegt
// Spielt immer nur das Video, das gerade zu sehen ist. Bei "Bewegung reduzieren" startet nichts von selbst.
const eyes={}; function watch(root,k=0){
  eyes[k]?.disconnect(); if(!root) return; let n=0;
  const io=eyes[k]=new IntersectionObserver(l=>{for(const e of l){const b=e.target,v=[...b.querySelectorAll('video')],on=e.isIntersecting; b.classList.toggle('an',on);
    if(on){v.forEach(x=>{x.muted=true;if(!FX.calm())run_(b,x)}); b.nextElementSibling?.querySelectorAll?.('video').forEach(x=>x.preload='auto'); if(b.matches('.rl')&&++n===2)mark('post')} else v.forEach(x=>{x.pause();b.classList.remove('halt')})}},{root:k?null:root,threshold:.55});
  root.querySelectorAll('.rl,.hero,.card').forEach(e=>io.observe(e));
}
const run_=(b,v)=>v.play().then(()=>{v.classList.add('da');b.classList.remove('halt')},()=>{if(v.paused&&b.classList.contains('an'))b.classList.add('halt')});
function tapVid(b){const v=b.querySelector('video');if(!v)return;if(v.paused)run_(b,v);else{v.pause();b.classList.add('halt')}}
const frame_=v=>{try{const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);return`<img src="${c.toDataURL('image/jpeg',.8)}" alt="">`}catch{return''}};
function source(b){
  const a=b.closest('[data-post]'); let el,q,sel,i=0,r='32px';
  if(a){const s=a.querySelector('.sl');i=Math.round(s.scrollLeft/s.clientWidth);el=s.children[i];q=P(a.dataset.post).shots[i];sel=`[data-post="${a.dataset.post}"] .sl`}
  else if(b.dataset.t){const p=near(T(b.dataset.t))[0];el=b.querySelector('.pic');q=p?p.shots[0]:{scene:'see8'};sel=`[data-t="${b.dataset.t}"] .pic`;r='22px'}
  else return null;
  const c=el.querySelector(':scope>svg,:scope>img');const v=el.querySelector('video.da'); if(b.closest('.rl'))r='0px';
  return{q,sel,i,r,html:v&&frame_(v)||c.outerHTML,zeit:v?.currentTime,tf:v?'none':getComputedStyle(c).transform,rect:FX.rel(el,phone)};
}
function lensAll(){view.querySelectorAll('main>header>.g,.over label,.under .seg,.zoom .rb,.cta,.dash,.lead,.mates>.g').forEach(FX.lens)}
function render(r){const[v,...x]=r.split('-');VIEWS[v](x.join('-'));lensAll()}
function go(r,back){
  const [v,...x]=r.split('-'); if(!VIEWS[v]||(v==='tour'&&!T(x.join('-')))||(v==='teilen'&&!draft))r='feed'; if(v==='unterwegs'&&!run)r='los';
  const from=route,old=view,o=r.startsWith('tour')?origin:null; origin=null; closeSheet();
  if(from===r&&ORDER.includes(r)){refresh();view.scrollTo({top:0,behavior:FX.calm()?'instant':'smooth'});return}
  if(from&&from!==r&&!back&&!['unterwegs','teilen'].includes(from))hist.push([from,old.scrollTop]);
  if(o){hero={id:r.slice(5),q:o.q};came={...o,id:r}}else if(!back&&r.startsWith('tour')&&from!==r){hero=null;came=null}
  const ret=back&&came?.id===from&&old.scrollTop<320&&old.querySelector('.hero-img');
  killMap(); route=r; view=document.createElement('main'); view.id='view'; view.tabIndex=-1; old.removeAttribute('id'); old.inert=true; old.classList.add('ghost');
  old.querySelectorAll('[id]').forEach(e=>{if(!e.closest('svg')||e.tagName==='svg')e.removeAttribute('id')});
  back?old.before(view):old.after(view);
  fresh=!FX.calm()&&!back; render(r); fresh=false; if(back)view.scrollTop=back[1]||0;
  tabs(); try{if(!['unterwegs','teilen'].includes(route)&&location.hash!=='#'+route)history.replaceState(null,'','#'+route)}catch{}
  let land=null; if(ret&&!FX.calm()){let e=view.querySelector(came.sel);if(e?.classList.contains('sl')){e.scrollTo({left:came.i*e.clientWidth,behavior:'instant'});e=e.children[came.i]}if(e){const q=FX.rel(e,phone);if(q.top>-q.height*.6&&q.top<phone.clientHeight-60)land=[e,q]}}
  const h=!FX.calm()&&o&&view.querySelector('.hero-img'), hr=h&&FX.rel(h,phone), rr=land&&FX.rel(ret,phone);
  old.querySelectorAll('video').forEach(v=>v.pause()); if(o?.zeit){const v=view.querySelector('.hero video');if(v)v.addEventListener('loadedmetadata',()=>v.currentTime=o.zeit,{once:true})}
  move(from,r,old,back,!!o);
  if(h)FX.fly(o.html,o.rect,hr,phone,o.r,'0px 0px 36px 36px',h,o.tf,'none');
  if(land){ret.style.visibility='hidden';const c=land[0].querySelector(':scope>svg,:scope>img'),v=ret.querySelector('video.da');FX.fly(v&&frame_(v)||ret.innerHTML,rr,land[1],phone,'0px 0px 36px 36px',came.r,land[0],'none',getComputedStyle(c).transform)}
}
function move(from,r,old,back,flown){
  const end=()=>old.remove(); if(FX.calm()||!from) return end();
  const a=ORDER.indexOf(from),b=ORDER.indexOf(r),d=Math.sign(b-a),opt={duration:560,easing:FX.soft,fill:'backwards'}; let out,into;
  if(back){out={transform:'translateY(80px) scale(.93)',opacity:0,borderRadius:'44px'};into=[{transform:'scale(.95)',opacity:.6},{transform:'none',opacity:1}]}
  else if(a>=0&&b>=0){out={transform:`translateX(${-d*70}px)`,opacity:0};into=[{transform:`translateX(${d*70}px)`,opacity:0},{transform:'none',opacity:1}]}
  else{out={transform:'scale(.93)',opacity:.3};into=flown?[{opacity:0},{opacity:1}]:[{transform:'translateY(90px) scale(.97)',opacity:0,borderRadius:'44px'},{transform:'none',opacity:1,borderRadius:'0px'}]}
  old.animate([out],{duration:back?420:460,easing:FX.soft,fill:'forwards'}).finished.then(end,end); setTimeout(end,1500);
  view.animate(into,opt); view.querySelectorAll('.hero .in>*').forEach((e,i)=>e.animate([{transform:'translateY(34px)',opacity:0},{transform:'none',opacity:1}],{...opt,duration:760,delay:(flown?330:120)+i*70}));
}
const cars=root=>{const m={};root.querySelectorAll('[data-post]').forEach(c=>m[c.dataset.post]=c.querySelector('.sl').scrollLeft);return()=>root.querySelectorAll('[data-post]').forEach(c=>{if(m[c.dataset.post])c.querySelector('.sl').scrollTo({left:m[c.dataset.post],behavior:'instant'})})};
function refresh(){if(route==='feed'){view.querySelectorAll('.rl [data-act=talk]').forEach(b=>{const p=P(b.dataset.id);b.querySelector('span').textContent=p.c.length+(S.say[p.id]||[]).length});return}if(ORDER.includes(route)&&route!=='entdecken'||route.startsWith('tour')){const y=view.scrollTop,b=cars(view);killMap();render(route);view.scrollTop=y;b()}}

const DEMO='https://www.tiktok.com/@beispiel/video/123';
const ACT={
 tab:e=>{S.tab=e.id;keep();VIEWS.feed();view.scrollTop=0;if(!FX.calm())view.querySelector('.rl')?.animate([{transform:'scale(1.06)',opacity:.2},{transform:'none',opacity:1}],{duration:620,easing:FX.soft})},
 follow:e=>{S.follow[e.id]=!S.follow[e.id];keep();toast(S.follow[e.id]?`Du folgst ${USERS[e.id][0]}`:`Du folgst ${USERS[e.id][0]} nicht mehr`);if(route==='feed'&&!open)view.querySelectorAll(`.wer [data-id="${e.id}"]`).forEach(b=>b.remove());else redo()},
 like:e=>{const on=S.liked[e.id]=!S.liked[e.id];keep();press('like',e.id,on,kn(P(e.id).likes+(on?1:0)))}, save:e=>{const on=S.saved[e.id]=!S.saved[e.id];keep();toast(on?'Tour gemerkt':'Tour nicht mehr gemerkt');press('save',e.id,on,on?'Gemerkt':'Merken');if(['los','profil'].includes(route))refresh()},
 credits:()=>{sheet(`<h3 class="s">Fotos und Videos</h3><p class="ex">Frei lizenzierte Aufnahmen von Wikimedia Commons, zugeschnitten, gekürzt und farblich leicht angepasst. Sie stammen nicht von den Beispielpersonen. Einige Wald- und Radbilder zeigen andere Gegenden.</p>${Object.values(PHOTOS).map(f=>`<div class="cr"><img src="${esc(f.src)}" alt=""><p><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.alt)}</a><br>${esc(f.by)}, <a href="${esc(f.licUrl)}" target="_blank" rel="noopener">${esc(f.lic)}</a></p></div>`).join('')}`);$('#sheet').dataset.k=''},
 talk:e=>talk(e.id), post:e=>openPost(e.id), close:()=>closeSheet(), back:()=>{const h=hist.pop()||['feed',0];go(h[0],h)},
 find:()=>{sheet(`<h3 class="s" style="padding-bottom:6px">Wo ist das?</h3><p class="ex">Du hast bei TikTok oder Instagram ein Video gesehen? Füge den Link ein, Spur sucht die Route dazu.</p><form class="say" style="padding-top:8px"><input type="text" id="cin" inputmode="url" placeholder="Link zum Video" aria-label="Link zum Video"><button class="btn">Suchen</button></form><div id="fund"><button class="lnk" data-act="demo" style="margin:10px 20px 0">Beispiel ausprobieren</button></div>`);$('#sheet').dataset.k='';
  $('#sheet form').addEventListener('submit',x=>{x.preventDefault();const v=$('#cin').value.trim();if(!v)return $('#cin').focus();if(v===DEMO)return ACT.demo();$('#fund').innerHTML=/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}\//i.test(v)?'<p class="none">Zu diesem Link kennt der Prototyp noch keine Route. In der echten App fragst du hier die Community.</p>':'<p class="none">Das sieht nicht nach einem Link aus. Kopiere ihn in der anderen App über „Teilen“.</p>'})},
 demo:()=>{const p=P('v2'),t=T(p.tour),q=p.shots[0];$('#cin').value=DEMO;$('#fund').innerHTML='<p class="none">Suche läuft</p>';setTimeout(()=>{if(!$('#fund'))return;$('#fund').innerHTML=`<div class="treffer" data-post="v2"><div class="sl"><div class="pic">${pic(q)}${vid(q)}</div></div><div><span class="dim">Route gefunden</span><b>${t.name}</b><span class="dim">${t.wo}<br>${facts(t)}</span></div></div><div class="row" style="padding:14px 20px 0"><button class="btn hot" data-act="spot" data-id="${t.id}" data-f="${q.f}">Route öffnen</button><button class="btn q" data-act="save" data-id="${t.id}"><span>${S.saved[t.id]?'Gemerkt':'Merken'}</span></button></div><p class="ex" style="padding-top:14px">Beispiel mit erfundenem Link.</p>`;const v=$('#fund video');if(!FX.calm())v.play().then(()=>v.classList.add('da'),()=>{})},FX.calm()?0:900)},
 ask:e=>{const p=P(e.id),on=S.frag[e.id];sheet(`<h3 class="s" style="padding-bottom:6px">Route gesucht</h3><p class="ex">Zu diesem Video fehlt noch die Route. Wer den Ort kennt, hängt seine Tour an, und alle Wartenden bekommen Bescheid.</p><div class="row" style="padding:8px 20px 0"><button class="btn hot" data-act="wait" data-id="${e.id}">${on?'Du bekommst Bescheid':'Bescheid geben'}</button><button class="btn q" data-act="know">Ich kenne sie</button></div>`);$('#sheet').dataset.k=''},
 wait:(e,b)=>{const on=S.frag[e.id]=!S.frag[e.id];keep();b.textContent=on?'Du bekommst Bescheid':'Bescheid geben';view.querySelectorAll(`[data-post="${e.id}"] .fn`).forEach(x=>x.textContent=P(e.id).frag+(on?1:0)+' wollen es wissen')},
 know:()=>{closeSheet();toast('In der echten App hängst du hier deine Tour an.')},
 share:e=>{const p=P(e.id),t=T(p.tour),q=p.shots[0];sheet(`<h3 class="s" style="padding-bottom:6px">Teilen</h3><p class="ex">${t?'Das Video bekommt die Route eingeblendet. Wer auf den Link tippt, sieht die Tour auch ohne App.':'Mehr Leute, mehr Chancen, dass jemand den Ort kennt.'}</p><div class="export pic">${pic(q)}${vid(q)}<div class="scrim"></div>${t?`<div>${shape(t,q.f)}<b>${t.name}</b><span>${facts(t)}</span></div>`:'<div><b>Wo ist das?</b></div>'}<em>Spur</em></div><div class="row" style="padding:18px 20px 0"><button class="btn" data-act="out">Video teilen</button><button class="btn q" data-act="out">Nur Link</button></div>`);$('#sheet').dataset.k='';const v=$('.export video');if(v&&!FX.calm())v.play().then(()=>v.classList.add('da'),()=>{})},
 out:()=>toast('In der echten App öffnet sich hier das Teilen-Menü.'),
 turn:(e,b)=>{const s=b.closest('.car').querySelector('.sl');s.scrollBy({left:e.v*s.clientWidth})}, spot:(e,b)=>{focus=+e.f;origin=source(b);go('tour-'+e.id)}, mode:e=>{F.mode=e.id;hits()},
 plan:e=>planSheet(e.id), pday:(e,b)=>{b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))},
 join:()=>{S.plans.unshift({...invite(),id:'v'+Date.now(),by:'',yes:1});S.inv=1;keep();refresh();toast('Zugesagt. Du findest die Tour unter „Los“.')}, nope:()=>{S.inv=1;keep();refresh();toast('Abgesagt')},
 cancel:e=>{S.plans=S.plans.filter(p=>p.id!==e.id);keep();refresh();toast('Verabredung abgesagt')}, together:e=>{const p=S.plans.find(p=>p.id===e.id);if(p)start(p.tour,p.who)},
 zin:()=>map.zoom(1.5), zout:()=>map.zoom(1/1.5), center:()=>{run.follow=true},
 filter:e=>{if(e.k==='off')F.off=!F.off;else F[e.k]=F[e.k]===e.id?'':e.id;hits()},
 rate:e=>{S.rate[e.id]=+e.v;keep();toast('Bewertung gespeichert');redo()}, start:e=>start(e.id),
 pause:()=>{run.paused=!run.paused;pauseLabel()}, shot, finish, ff:()=>{run.fast=7;run.fastEnd=run.last+1800}, astray:()=>{run.off=5},
 pick:e=>{const l=draft.sel,i=l.indexOf(+e.v);i<0?l.push(+e.v):l.splice(i,1);picks()}, cond:e=>{const c=draft.cond,i=c.indexOf(e.id);i<0?c.push(e.id):c.splice(i,1);conds()}, drate:e=>{draft.rate=+e.v;conds()}, publish,
 discard:()=>{sheet('<div class="pad" style="padding-top:0"><h2 style="font-size:22px">Aufzeichnung verwerfen?</h2><p style="margin-bottom:16px">Strecke, Fotos und Text gehen verloren.</p><div class="row"><button class="btn q" data-act="close">Behalten</button><button class="btn end" data-act="drop">Verwerfen</button></div></div>');$('#sheet').dataset.k=''},
 drop:()=>{draft=null;go('los')}, reset:()=>{S={...structuredClone(base),v:4};keep();signs();hist=[];go('feed');toast('Alles zurückgesetzt')}
};
// Knöpfe an Ort und Stelle umschalten, damit nichts springt
function press(k,id,on,txt){document.querySelectorAll(`[data-act="${k}"][data-id="${id}"]`).forEach(b=>{b.classList.toggle('on',on);b.classList.toggle('pump',on);b.setAttribute('aria-pressed',on);const s=b.querySelector('span');if(s)s.textContent=txt})}
function burst(car){if(FX.calm())return;const h=document.createElement('div');h.className='burst';h.innerHTML=ic('heart');car.append(h);h.animate([{transform:'scale(.2) rotate(-14deg)',opacity:0},{transform:'scale(1.15) rotate(4deg)',opacity:1,offset:.35},{transform:'scale(1)',opacity:1,offset:.7},{transform:'translateY(-40px) scale(1.3)',opacity:0}],{duration:900,easing:'ease-out'}).finished.then(()=>h.remove(),()=>{})}
function redo(){const s=$('#sheet');if(open&&s.dataset.k==='post'){const y=s.scrollTop,b=cars(s);s.querySelector('article').outerHTML=card(P(s.dataset.p));s.scrollTop=y;b()} refresh()}
let tapped={};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act],[data-go],[data-step]'); if(!b){
    if(e.target.id==='shade')closeSheet();
    const c=e.target.closest('.sl'); if(c){if(tapped.c===c&&e.timeStamp-tapped.t<340){const id=c.closest('[data-post]').dataset.post;burst(c.parentNode);if(!S.liked[id])ACT.like({id});clearTimeout(tapped.w);tapped.c=null}else{const b=c.closest('.rl');tapped={c,t:e.timeStamp,w:b&&setTimeout(()=>tapVid(b),300)}}} // Doppeltippen gefällt
    return}
  if(b.dataset.step)return step(b.dataset.step); if(b.dataset.go)return run&&route==='unterwegs'?closeSheet():(origin=source(b),go(b.dataset.go));
  ACT[b.dataset.act]?.(b.dataset,b);
});
document.addEventListener('input',e=>{if(e.target.id==='q'){F.q=e.target.value;hits()}});
document.addEventListener('change',e=>{const k=e.target.dataset?.sw;if(k){draft[k]=e.target.checked;if(k==='hide')trim()}});
// Beim Wischen gleitet der Punkt auf der kleinen Route mit
document.addEventListener('scroll',e=>{const s=e.target;if(!s.classList?.contains('sl'))return;const c=s.closest('[data-post]'),p=c&&P(c.dataset.post);if(!p)return;
  if(!T(p.tour))return;const x=clamp(s.scrollLeft/s.clientWidth,0,p.shots.length-1),i=Math.floor(x),g=p.shots[Math.min(i+1,p.shots.length-1)].f,f=p.shots[i].f+(g-p.shots[i].f)*(x-i),t=T(p.tour),d=dotAt(t,f),b=c.querySelector('.spot'),o=b?.querySelector('circle');if(!o)return;
  o.setAttribute('cx',d[0]);o.setAttribute('cy',d[1]);if(!b.matches('.route')){b.querySelector('b').textContent='km '+n1(f*t.km);b.querySelector('span').textContent=n0(d[2])+' m'}b.dataset.f=f;c.querySelectorAll('.segs i').forEach((k,n)=>k.style.setProperty('--p',clamp(x-n+1,0,1)))},true);
document.addEventListener('keydown',e=>{if(e.target.classList?.contains('sl')&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();e.target.scrollBy({left:(e.key==='ArrowLeft'?-1:1)*e.target.clientWidth})}if(e.key==='Escape')closeSheet();if(e.key==='Tab'&&open){const f=[...$('#sheet').querySelectorAll('button,input')],a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&a===f.at(-1)){e.preventDefault();f[0].focus()}}});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h&&h!==route)go(h)});
new MutationObserver(()=>map?.paint()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>map?.paint());
FX.lens($('#tabs')); document.fonts?.ready.then(()=>{map?.paint();tabs();if(route==='feed')FX.blob($('#ftab'),FEEDS.indexOf(S.tab))});
$('.range').innerHTML=`<path d="M0 300V190L70 150 130 175 215 95 270 140 330 110 420 165 500 100 585 155 660 120 800 185V300Z" fill="#8b6f80"/><path d="M0 300V225L90 185 160 215 250 165 340 220 430 180 520 225 640 170 800 235V300Z" fill="#525a70"/><path d="M0 300V262Q120 225 260 255T540 250 800 268V300Z" fill="#1e2733"/>`;
const hot=window.claude?.hot, boot=d=>{if(d?.draft?.m){draft=d.draft;draft.m.t=T(draft.m.id)} signs(); const h=location.hash.slice(1); go(draft?'teilen':/^(feed|entdecken|los|profil|tour-)/.test(h)?h:'feed')};
hot?.snapshot?.(()=>draft?{draft:{...draft,m:{...draft.m,id:draft.m.t.id,t:null}}}:{});
hot?.ready?hot.ready(boot):boot(hot?.data);
}
