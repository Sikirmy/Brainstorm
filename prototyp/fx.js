// Bewegung und Glas. Alles schaltet sich ab, wenn das Gerät "Bewegung reduzieren" meldet.
const FX=(()=>{
  const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches, root=document.documentElement;
  // Federkurve als linear(), damit CSS und Web Animations dieselbe Bewegung nutzen
  const curve=(damp,freq)=>'linear('+Array.from({length:41},(_,i)=>{const t=i/40;return i===40?1:(1-Math.exp(-damp*t)*(Math.cos(freq*t)+damp/freq*Math.sin(freq*t))).toFixed(4)}).join()+')';
  const ok=CSS.supports('transition-timing-function','linear(0,1)');
  const spring=ok?curve(7,8.5):'cubic-bezier(.3,1.3,.5,1)', soft=ok?curve(7.5,3):'cubic-bezier(.2,.9,.2,1)';
  root.style.setProperty('--spring',spring); root.style.setProperty('--soft-out',soft);

  // Lichtbrechung am Glasrand. Nur Chromium wendet SVG-Filter auf den Hintergrund an, sonst bleibt das Milchglas aus dem CSS.
  const lensy=/Chrom(e|ium)\//.test(navigator.userAgent)&&CSS.supports('backdrop-filter','url(#a)'); let defs; const made={}; // gleich große Flächen teilen sich eine Linse
  function lens(el){
    if(!lensy||el._lens) return; el._lens=1;
    if(!defs){defs=document.createElementNS('http://www.w3.org/2000/svg','svg');defs.setAttribute('width',0);defs.setAttribute('height',0);defs.style.position='absolute';document.body.append(defs)}
    let lw=0,lh=0;
    const build=()=>{
      if(!el.isConnected){ro.disconnect();return}
      const w=Math.round(el.offsetWidth), h=Math.round(el.offsetHeight); if(!w||!h||(w===lw&&h===lh)) return; lw=w;lh=h;
      const r=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,w/2,h/2), rim=Math.min(20,h/2.4), q=2, id=`lens-${w}-${h}-${Math.round(r)}`, cw=Math.ceil(w/q), ch=Math.ceil(h/q);
      el.style.setProperty('--lens',`url(#${id})`); el.classList.add('lens'); if(made[id]) return; made[id]=1;
      const f=document.createElementNS('http://www.w3.org/2000/svg','filter'); f.id=id; defs.append(f);
      const c=document.createElement('canvas'); c.width=cw;c.height=ch; const g=c.getContext('2d'), im=g.createImageData(cw,ch);
      for(let y=0;y<ch;y++) for(let x=0;x<cw;x++){
        const px=x*q+q/2-w/2, py=y*q+q/2-h/2, qx=Math.abs(px)-(w/2-r), qy=Math.abs(py)-(h/2-r), ax=Math.max(qx,0), ay=Math.max(qy,0), L=Math.hypot(ax,ay);
        const d=-(Math.min(Math.max(qx,qy),0)+L-r); let nx=0,ny=0; if(L>0){nx=ax/L;ny=ay/L}else if(qx>qy)nx=1;else ny=1;
        const m=d<rim?(1-Math.max(d,0)/rim)**2.2:0, o=(y*cw+x)*4;
        im.data[o]=128-nx*Math.sign(px)*m*127; im.data[o+1]=128-ny*Math.sign(py)*m*127; im.data[o+2]=128; im.data[o+3]=255;
      }
      g.putImageData(im,0,0);
      for(const [k,v] of Object.entries({x:0,y:0,width:w,height:h,filterUnits:'userSpaceOnUse',primitiveUnits:'userSpaceOnUse','color-interpolation-filters':'sRGB'})) f.setAttribute(k,v);
      f.innerHTML=`<feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="b"/><feDisplacementMap in="b" in2="m" scale="64" xChannelSelector="R" yChannelSelector="G"/>`;
    };
    const ro=new ResizeObserver(build); ro.observe(el); build();
  }
  // Markierung gleitet wie ein Tropfen von Knopf zu Knopf
  const mem={};
  function blob(box,to){
    const items=[...box.querySelectorAll(':scope>button')], b=box.querySelector(':scope>.blob'); if(!b) return;
    const t=items[to]; if(!t){b.style.opacity=0;return} b.style.opacity=1;
    const x=t.offsetLeft, w=t.offsetWidth, [from,fw]=mem[box.id]||[]; mem[box.id]=[x,w]; b.style.transform=`translateX(${x}px)`; b.style.width=w+'px';
    if(from===undefined||from===x||calm()) return;
    b.animate([{transform:`translateX(${from}px)`,width:fw+'px'},{transform:`translateX(${Math.min(from,x)+Math.abs(x-from)*.18}px) scaleY(.82)`,width:Math.abs(x-from)*.64+w+'px',offset:.3},{transform:`translateX(${x}px)`,width:w+'px'}],{duration:620,easing:soft});
  }
  const rel=(el,box)=>{const a=el.getBoundingClientRect(),b=box.getBoundingClientRect();return{left:a.left-b.left,top:a.top-b.top,width:a.width,height:a.height}};
  // Ein Bild wächst von seiner alten an seine neue Stelle
  function fly(html,from,to,box,r0,r1,target,t0,t1){
    const e=document.createElement('div'); e.className='pic fly'; e.innerHTML=html; box.append(e); target.style.visibility='hidden';
    const px=o=>({left:o.left+'px',top:o.top+'px',width:o.width+'px',height:o.height+'px'});
    const a=e.animate([{...px(from),borderRadius:r0},{...px(to),borderRadius:r1}],{duration:620,easing:soft,fill:'both'});
    e.firstElementChild.animate([{transform:t0},{transform:t1}],{duration:620,easing:soft,fill:'both'});
    const end=()=>{target.style.visibility='';e.remove()}; a.finished.then(end,end);
  }
  function count(el,to,fmt){
    if(calm()){el.textContent=fmt(to);return} const t0=performance.now();
    const f=t=>{if(!el.isConnected)return;const p=Math.min(1,(t-t0)/1100);el.textContent=fmt(to*(1-(1-p)**4));if(p<1)requestAnimationFrame(f)}; requestAnimationFrame(f);
  }
  return{calm,spring,soft,lens,blob,rel,fly,count};
})();
