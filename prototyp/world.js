// Echte Karte der Tegernseer Berge (karte.webp, data.js), dazu die Orte aus dem allgemeinen Feed (welt/, welt.js).
// Strecken folgen echten Wegen.
const SIZE = 1000; GEO.img='karte';          // Karte 1000 x 1000 Einheiten, 1 Einheit = 15,73 Meter
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
function at(t,s){
  s=clamp(s,0,t.len); let a=0,b=t.cum.length-1; while(b-a>1){const m=(a+b)>>1; t.cum[m]<=s?a=m:b=m}
  const f=(s-t.cum[a])/((t.cum[b]-t.cum[a])||1), p=t.pts[a], q=t.pts[b];
  return {x:p[0]+(q[0]-p[0])*f, y:p[1]+(q[1]-p[1])*f, e:t.ele[a]+(t.ele[b]-t.ele[a])*f, dx:q[0]-p[0], dy:q[1]-p[1]};
}
function nearest(pts,x,y){ let d=1e9,k=0; for(let i=0;i<pts.length;i++){const q=(pts[i][0]-x)**2+(pts[i][1]-y)**2; if(q<d){d=q;k=i}} return {d:Math.sqrt(d),i:k}; }


const TOURS=[
 {id:'neureuth',name:'Neureuth und Gindelalmschneid',sport:'Wandern',off:1,rate:4.7,n:212},
 {id:'riederstein',name:'Riederstein ab Tegernsee',sport:'Wandern',off:0,by:'Lena Brandl',rate:4.6,n:64},
 {id:'baumgarten',name:'Baumgartenschneid über Riederstein',sport:'Wandern',off:1,rate:4.8,n:141},
 {id:'wallberg',name:'Wallberg und Setzberg',sport:'Wandern',off:0,by:'Mira Kofler',rate:4.5,n:98},
 {id:'hirschberg',name:'Hirschberg ab Scharling',sport:'Wandern',off:1,rate:4.7,n:187},
 {id:'seerunde',name:'Tegernsee-Runde',sport:'Radtour',off:1,rate:4.3,n:256},
 {id:'aueralm',name:'Aueralm-Schleife',sport:'Mountainbike',off:0,by:'Jonas Wirth',rate:4.4,n:73},
 {id:'saeuling',name:'Säuling ab Pflach',sport:'Wandern',off:0,by:'Finn Berger',rate:4.8,n:318,wo:'Ammergauer Alpen, Tirol'},
 {id:'first',name:'First Cliff Walk und Bachalpsee',sport:'Wandern',off:1,rate:4.6,n:1204,wo:'Grindelwald, Schweiz'},
 {id:'landwasser',name:'Landwasserviadukt ab Filisur',sport:'Wandern',off:1,rate:4.7,n:642,wo:'Graubünden, Schweiz'},
 {id:'bueelen',name:'Büelenhorn ab Monstein',sport:'Wandern',off:0,by:'Nia Vogt',rate:4.9,n:57,wo:'Davos, Schweiz'},
 {id:'hooker',name:'Hooker Valley Track',sport:'Wandern',off:1,rate:4.9,n:2310,wo:'Aoraki, Neuseeland'}
];
for(const t of TOURS){
  t.geo=GEO.tours[t.id]?GEO:WELT[t.id]; t.wo||='Tegernseer Berge'; const g=t.geo.tours[t.id]; t.pts=g.p.map(p=>[p[0],p[1]]); t.ele=g.p.map(p=>p[2]); t.km=g.km; t.up=g.up; t.down=g.down;
  t.cum=[0]; for(let i=1;i<t.pts.length;i++) t.cum.push(t.cum[i-1]+Math.hypot(t.pts[i][0]-t.pts[i-1][0],t.pts[i][1]-t.pts[i-1][1]));
  t.len=t.cum[t.cum.length-1]; t.max=Math.max(...t.ele);
  // Gehzeit nach DIN 33466: der größere Wert zählt ganz, der kleinere halb
  if(t.sport==='Wandern'){ const h=t.km/4, v=t.up/300+t.down/500; t.min=(Math.max(h,v)+Math.min(h,v)/2)*60; }
  else t.min=(t.km/(t.sport==='Radtour'?16:14)+t.up/700)*60;
  t.diff=t.sport==='Radtour'?'Leicht':t.up<500?'Leicht':t.up<1000?'Mittel':'Schwer';
  if(!t.by) t.by='Tourismusregion (Beispiel)';
}
for(const t of TOURS) t.top=Math.max(t.max,...t.geo.peaks.filter(p=>nearest(t.pts,p[2],p[3]).d*t.geo.M<63).map(p=>p[1]));
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const BASES={}; const base=w=>{const f=(w===GEO?'':'welt/')+w.img+(isDark()?'-nacht.webp':'.webp');if(!BASES[f]){BASES[f]=new Image();BASES[f].src=f}return BASES[f]};
class MapView{
  constructor(canvas,o={}){
    this.c=canvas; this.g=canvas.getContext('2d'); this.o=o; this.geo=o.geo||GEO; this.x=500; this.y=500; this.z=.5; this.pins=[]; this.lines=[];
    this.ro=new ResizeObserver(()=>{const r=canvas.getBoundingClientRect(); if(!r.width)return; this.w=r.width; this.h=r.height; const d=Math.min(devicePixelRatio||1,2.5);
      canvas.width=r.width*d; canvas.height=r.height*d; this.d=d; if(this.box&&!this.moved) this.fit(...this.box); this.paint()});
    this.ro.observe(canvas);
    if(o.drag) this.bind();
  }
  stop(){this.ro.disconnect()}
  fit(pts,pad=36,bottom=0,fly){ // fly: Kamera gleitet zum neuen Ausschnitt
    this.box=[pts,pad,bottom]; if(!this.w) return; const from=[this.x,this.y,this.z];
    const X=pts.map(p=>p[0]), Y=pts.map(p=>p[1]), a=Math.min(...X), b=Math.max(...X), c=Math.min(...Y), d=Math.max(...Y), top=this.o.top||0;
    this.z=Math.min((this.w-pad*2)/(b-a||1),(this.h-pad*2-bottom-top)/(d-c||1),3);
    this.x=(a+b)/2; this.y=(c+d)/2+(bottom-top)/2/this.z; this.lim();
    if(fly&&!FX.calm()){this.tw={from,to:[this.x,this.y,this.z],t:performance.now()};[this.x,this.y,this.z]=from}else this.tw=null;
  }
  lim(){ if(!this.w) return; this.z=clamp(this.z,Math.max(this.w,this.h)/SIZE,6); const a=this.w/2/this.z, b=this.h/2/this.z; this.x=clamp(this.x,a,SIZE-a); this.y=clamp(this.y,b,SIZE-b+(this.o.bottom||0)/this.z); } // bottom: Rand, den Bedienelemente verdecken
  sx(x){return (x-this.x)*this.z+this.w/2} sy(y){return (y-this.y)*this.z+this.h/2}
  zoom(f,px=this.w/2,py=this.h/2){ const wx=this.x+(px-this.w/2)/this.z, wy=this.y+(py-this.h/2)/this.z; this.z*=f; this.lim(); this.x=wx-(px-this.w/2)/this.z; this.y=wy-(py-this.h/2)/this.z; this.lim(); this.moved=true; this.paint(); }
  bind(){
    const c=this.c, P=new Map(); let far=0; c.classList.add('drag');
    const xy=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    c.addEventListener('pointerdown',e=>{this.tw=null;c.setPointerCapture(e.pointerId);P.set(e.pointerId,xy(e));if(P.size===1)far=0});
    c.addEventListener('pointermove',e=>{ if(!P.has(e.pointerId))return; const o=P.get(e.pointerId), n=xy(e);
      if(P.size===1){far+=Math.hypot(n[0]-o[0],n[1]-o[1]); if(far>5){this.x-=(n[0]-o[0])/this.z;this.y-=(n[1]-o[1])/this.z;this.moved=true;this.lim();this.paint();this.o.move?.()}}
      else{const q=[...P.entries()].find(k=>k[0]!==e.pointerId)[1]; far=99; this.zoom(Math.hypot(n[0]-q[0],n[1]-q[1])/(Math.hypot(o[0]-q[0],o[1]-q[1])||1),(n[0]+q[0])/2,(n[1]+q[1])/2);this.o.move?.()}
      P.set(e.pointerId,n)});
    const up=e=>{ if(P.delete(e.pointerId)&&e.type==='pointerup'&&far<=5&&!P.size) this.tap(xy(e)) };
    c.addEventListener('pointerup',up); c.addEventListener('pointercancel',up);
    c.addEventListener('wheel',e=>{e.preventDefault();this.zoom(Math.exp(-e.deltaY*.0015),...xy(e));this.o.move?.()},{passive:false});
  }
  tap([px,py]){
    const pin=[...this.pins].reverse().find(p=>p.id&&Math.hypot(this.sx(p.x)-px,this.sy(p.y)-py)<26); if(pin) return this.o.pin?.(pin.id);
    const wx=this.x+(px-this.w/2)/this.z, wy=this.y+(py-this.h/2)/this.z; let best=null,d=18/this.z;
    for(const l of this.lines) if(l.id){const n=nearest(l.pts,wx,wy).d;if(n<d){d=n;best=l.id}} if(best) this.o.tour?.(best);
  }
  paint(){ if(this.q||!this.w) return; this.q=requestAnimationFrame(()=>{this.q=0;this.draw()}); }
  draw(){
    const now=performance.now();
    if(this.tw){const {from,to,t}=this.tw,p=Math.min(1,(now-t)/900),e=1-(1-p)**4;this.x=from[0]+(to[0]-from[0])*e;this.y=from[1]+(to[1]-from[1])*e;this.z=Math.exp(Math.log(from[2])+(Math.log(to[2])-Math.log(from[2]))*e);this.lim();if(p<1)this.paint();else this.tw=null}
    const g=this.g, z=this.z, dark=isDark(), B=base(this.geo), INK=dark?'#f3f5f6':'#11151a', HALO=dark?'#0c0f12dd':'#ffffffe6';
    g.setTransform(this.d,0,0,this.d,0,0); g.imageSmoothingQuality='high';
    if(!B.complete||!B.naturalWidth){B.addEventListener('load',()=>this.paint(),{once:true});return}
    const end=this.sy(SIZE), bg=dark?'12,15,18':'226,230,230'; if(end<this.h){g.fillStyle=`rgb(${bg})`;g.fillRect(0,0,this.w,this.h)}
    g.drawImage(B,this.sx(0),this.sy(0),SIZE*z,SIZE*z);
    if(end<this.h){const f=g.createLinearGradient(0,end-70,0,end);f.addColorStop(0,`rgba(${bg},0)`);f.addColorStop(1,`rgb(${bg})`);g.fillStyle=f;g.fillRect(0,end-70,this.w,71)}
    g.lineCap=g.lineJoin='round';
    const path=p=>{g.beginPath();for(let i=0;i<p.length;i++){const X=this.sx(p[i][0]),Y=this.sy(p[i][1]);i?g.lineTo(X,Y):g.moveTo(X,Y)}};
    for(const l of this.lines){ if(l.pts.length<2)continue; let P=l.pts; if(l.t0&&!FX.calm()){const p=Math.min(1,(now-l.t0)/1500);if(p<1){P=P.slice(0,Math.max(2,Math.ceil(P.length*(p<.5?2*p*p:1-(-2*p+2)**2/2))));this.paint()}} path(P); g.setLineDash(l.dash||[]); if(l.edge){g.lineWidth=l.w+3.5;g.strokeStyle=l.edge;g.stroke()} g.lineWidth=l.w;g.strokeStyle=l.col;g.stroke(); g.setLineDash([]) }
    g.textAlign='center'; g.lineWidth=4; const used=[];
    const label=(s,x,y,sym)=>{let X=this.sx(x),Y=this.sy(y);const PX=X;if(X<0||X>this.w||Y<0||Y>this.h+20)return; g.font='600 13px Geist,sans-serif';const w=g.measureText(s).width/2; X=clamp(X,w+8,Math.max(w+8,this.w-w-8)); const under=this.pins.some(p=>p.img&&Math.abs(this.sx(p.x)-X)<w+18&&Math.abs(this.sy(p.y)-Y-14)<26)?Math.max(0,...this.pins.filter(p=>p.img&&Math.abs(this.sx(p.x)-X)<w+18).map(p=>this.sy(p.y)+36-Y-19).filter(d=>d<50)):0;
      if(used.some(u=>Math.abs(u[0]-X)<u[2]+w&&Math.abs(u[1]-Y)<17))return; used.push([X,Y,w]);
      if(sym===1){g.fillStyle=INK;g.beginPath();g.moveTo(PX,Y-7);g.lineTo(PX+6,Y+4);g.lineTo(PX-6,Y+4);g.fill()} g.strokeStyle=HALO;g.strokeText(s,X,Y+19+under);g.fillStyle=INK;g.fillText(s,X,Y+19+under)};
    if(!this.o.plain){
      for(const [s,x,y] of this.geo.towns) label(s,x,y-12,2);
      for(const [s,h,x,y] of z<.6?this.geo.peaks.slice(0,4):this.geo.peaks) label(s+' '+h.toLocaleString('de'),x,y,1);
    }
    for(const p of this.pins){ const X=this.sx(p.x),Y=this.sy(p.y); if(X<-40||X>this.w+40||Y<-40||Y>this.h+40)continue;
      if(p.img){const r=z<.6?13:17;g.beginPath();g.arc(X,Y,r+3,0,7);g.fillStyle=p.warn?'#f2583c':'#fff';g.fill();g.save();g.beginPath();g.arc(X,Y,r,0,7);g.clip();if(p.img.complete&&p.img.naturalWidth){const s=Math.min(p.img.naturalWidth,p.img.naturalHeight);g.drawImage(p.img,(p.img.naturalWidth-s)/2,(p.img.naturalHeight-s)/2,s,s,X-r,Y-r,r*2,r*2)}else{p.img.onload=()=>this.paint()}g.restore()}
      else if(p.txt){g.beginPath();g.arc(X,Y,15,0,7);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(X,Y,12.5,0,7);g.fillStyle=p.col;g.fill();g.fillStyle='#fff';g.font='600 13px Geist,sans-serif';g.fillText(p.txt,X,Y+4.5)}
      else if(p.me){g.beginPath();g.arc(X,Y,FX.calm()?19:14+(now/45)%26,0,7);g.fillStyle=`rgba(24,132,190,${FX.calm()?.22:.42*(1-(now/45)%26/26)})`;g.fill();g.save();g.translate(X,Y);g.rotate(p.a);g.beginPath();g.moveTo(0,-13);g.lineTo(10,10);g.lineTo(0,5);g.lineTo(-10,10);g.closePath();g.fillStyle='#1480ba';g.strokeStyle='#fff';g.lineWidth=3;g.stroke();g.fill();g.restore()}
      else{g.beginPath();g.arc(X,Y,7,0,7);g.fillStyle=p.col||'#fff';g.strokeStyle='#1e2623';g.lineWidth=3;g.fill();g.stroke()} }
  }
}
