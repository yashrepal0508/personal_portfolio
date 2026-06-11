/* ============ Yash Repal — Portfolio interactions ============ */
(function(){
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // FX config + animation-loop registry (driven by the Tweaks panel)
  window.FX = window.FX || { densityMult: 1.8, motion: !reduce };
  window.__loops = [];
  window.PortfolioFX = {
    setMotion(on){ window.FX.motion = on; window.__loops.forEach(l=> on ? l.start() : l.stop()); },
    setDensity(m){ window.FX.densityMult = m; window.__loops.forEach(l=> l.reinit && l.reinit()); },
    setHeadline(w){ if(window.__scramble) window.__scramble(w); }
  };

  /* ---------- fixed cosmic starfield + connective network + parallax ---------- */
  (function(){
    const cv = document.getElementById('bg-canvas'); if(!cv) return;
    const ctx = cv.getContext('2d');
    let w,h,dpr, stars=[], nodes=[], par={x:0,y:0,tx:0,ty:0}, mouse={x:-999,y:-999,active:false}, raf=null;
    function size(){ dpr=Math.min(devicePixelRatio||1,2); w=innerWidth; h=innerHeight; cv.width=w*dpr; cv.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
    function init(){
      size();
      const sN=Math.min(360, Math.floor(w*h/6500*window.FX.densityMult));
      stars=[]; for(let i=0;i<sN;i++) stars.push({x:Math.random()*w,y:Math.random()*h,z:Math.random(),tw:Math.random()*Math.PI*2});
      const nN=Math.min(110, Math.floor(w*h/22000*window.FX.densityMult));
      nodes=[]; for(let i=0;i<nN;i++) nodes.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28});
    }
    function step(){
      ctx.clearRect(0,0,w,h);
      par.x += (par.tx-par.x)*0.06; par.y += (par.ty-par.y)*0.06;
      // stars
      for(const s of stars){ s.tw+=0.02; const tw=0.5+Math.sin(s.tw)*0.5; const px=s.x+par.x*48*s.z; const py=s.y+par.y*48*s.z; const r=0.4+s.z*1.5;
        ctx.beginPath(); ctx.arc(px,py,r,0,7); ctx.fillStyle=`rgba(${190+s.z*65|0},${225+s.z*30|0},255,${(0.2+s.z*0.55)*tw})`; ctx.fill(); }
      // network nodes
      for(const p of nodes){ p.x+=p.vx; p.y+=p.vy;
        if(p.x<0||p.x>w)p.vx*=-1; if(p.y<0||p.y>h)p.vy*=-1;
        if(mouse.active){ const dx=mouse.x-p.x, dy=mouse.y-p.y, d=Math.hypot(dx,dy); if(d<180){ p.x+=dx/d*0.7; p.y+=dy/d*0.7; } }
      }
      for(let i=0;i<nodes.length;i++){
        const a=nodes[i];
        const ax=a.x+par.x*20, ay=a.y+par.y*20;
        for(let j=i+1;j<nodes.length;j++){
          const b=nodes[j]; const d=Math.hypot(a.x-b.x,a.y-b.y);
          if(d<150){ const o=(1-d/150)*0.4; ctx.strokeStyle=`rgba(110,150,255,${o})`; ctx.lineWidth=0.65; ctx.beginPath(); ctx.moveTo(ax,ay); ctx.lineTo(b.x+par.x*20,b.y+par.y*20); ctx.stroke(); }
        }
        ctx.beginPath(); ctx.arc(ax,ay,1.5,0,7); ctx.fillStyle='rgba(130,200,255,0.8)'; ctx.fill();
        if(mouse.active){ const dm=Math.hypot(mouse.x-a.x,mouse.y-a.y); if(dm<180){ ctx.strokeStyle=`rgba(42,216,255,${(1-dm/180)*0.5})`; ctx.lineWidth=0.7; ctx.beginPath(); ctx.moveTo(ax,ay); ctx.lineTo(mouse.x,mouse.y); ctx.stroke(); } }
      }
      if(window.FX.motion) raf=requestAnimationFrame(step); else raf=null;
    }
    function still(){ ctx.clearRect(0,0,w,h); for(const s of stars){ ctx.beginPath(); ctx.arc(s.x,s.y,0.4+s.z*1.5,0,7); ctx.fillStyle=`rgba(200,225,255,${0.2+s.z*0.5})`; ctx.fill(); } for(let i=0;i<nodes.length;i++){ const a=nodes[i]; for(let j=i+1;j<nodes.length;j++){ const b=nodes[j]; const d=Math.hypot(a.x-b.x,a.y-b.y); if(d<150){ ctx.strokeStyle=`rgba(110,150,255,${(1-d/150)*0.4})`; ctx.lineWidth=0.65; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); } } ctx.beginPath(); ctx.arc(a.x,a.y,1.5,0,7); ctx.fillStyle='rgba(130,200,255,0.8)'; ctx.fill(); } }
    addEventListener('resize', init);
    addEventListener('pointermove', e=>{ par.tx=(e.clientX/innerWidth-0.5); par.ty=(e.clientY/innerHeight-0.5); mouse.x=e.clientX; mouse.y=e.clientY; mouse.active=true; });
    addEventListener('pointerleave', ()=> mouse.active=false);
    init();
    window.__loops.push({ start(){ if(!raf && window.FX.motion) step(); }, stop(){ cancelAnimationFrame(raf); raf=null; still(); }, reinit(){ init(); if(window.FX.motion){ if(!raf) step(); } else still(); } });
    if(reduce || !window.FX.motion){ still(); } else step();
  })();

  /* ---------- hero orbit ---------- */
  (function(){
    const cv=document.querySelector('[data-orbit]'); if(!cv) return; const ctx=cv.getContext('2d');
    let w,h,dpr,raf=null,t=0,orbs=[],tilt={x:0,y:0,tx:0,ty:0};
    function size(){ dpr=Math.min(devicePixelRatio||1,2); w=cv.clientWidth; h=cv.clientHeight; cv.width=w*dpr; cv.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
    function init(){ size(); orbs=[]; const N=52; for(let i=0;i<N;i++) orbs.push({a:Math.random()*Math.PI*2,r:0.30+Math.random()*0.22,sp:(0.1+Math.random()*0.45)*(Math.random()<.5?1:-1),tl:0.42+Math.random()*0.36,sz:0.8+Math.random()*1.9}); }
    function step(){
      ctx.clearRect(0,0,w,h); t+=0.006;
      tilt.x+=(tilt.tx-tilt.x)*0.06; tilt.y+=(tilt.ty-tilt.y)*0.06;
      const cx=w/2+tilt.x*18, cy=h/2+tilt.y*18, base=Math.min(w,h);
      ctx.strokeStyle='rgba(124,108,255,0.13)'; ctx.lineWidth=1;
      for(const rr of [0.34,0.45,0.56]){ ctx.beginPath(); ctx.ellipse(cx,cy,base*rr,base*rr*0.6,0,0,7); ctx.stroke(); }
      const proj=orbs.map(o=>{ const a=o.a+t*o.sp*8; return {x:cx+Math.cos(a)*base*o.r, y:cy+Math.sin(a)*base*o.r*o.tl, z:Math.sin(a), o}; });
      proj.sort((p,q)=>p.z-q.z);
      for(const p of proj){ const al=0.32+(p.z+1)/2*0.6; ctx.beginPath(); ctx.arc(p.x,p.y,p.o.sz*(0.7+(p.z+1)/2*0.8),0,7); ctx.fillStyle=`rgba(${p.z>0?'120,230,255':'150,120,255'},${al})`; ctx.shadowBlur=9; ctx.shadowColor='rgba(124,108,255,0.85)'; ctx.fill(); ctx.shadowBlur=0; }
      if(window.FX.motion) raf=requestAnimationFrame(step); else raf=null;
    }
    let visible=true;
    const stage=document.querySelector('.portrait-stage');
    const home=document.getElementById('home');
    if(home&&stage) home.addEventListener('pointermove', e=>{ const r=stage.getBoundingClientRect(); tilt.tx=((e.clientX-r.left)/r.width-0.5); tilt.ty=((e.clientY-r.top)/r.height-0.5); });
    addEventListener('resize', init); init();
    window.__loops.push({ start(){ if(visible && !raf && window.FX.motion) step(); }, stop(){ cancelAnimationFrame(raf); raf=null; }, reinit(){ init(); if(visible && window.FX.motion && !raf) step(); } });
    const io=new IntersectionObserver(es=>es.forEach(e=>{ visible=e.isIntersecting; if(visible){ if(!raf && window.FX.motion) step(); } else { cancelAnimationFrame(raf); raf=null; } }),{threshold:0.02}); io.observe(cv);
    if(reduce) step();
    // gentle float on skill chips
    if(!reduce){ document.querySelectorAll('.skill-chip').forEach((c,i)=>{ c.style.animation=`chipfloat ${5+i*0.7}s ease-in-out ${i*0.4}s infinite`; }); }
  })();

  /* ---------- scroll reveal ---------- */
  (function(){
    const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }),{threshold:0.12,rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  })();

  /* ---------- nav: scrolled state + scrollspy + mobile ---------- */
  (function(){
    const nav=document.querySelector('nav');
    addEventListener('scroll', ()=>{ nav.classList.toggle('scrolled', scrollY>20); }, {passive:true});
    const links=[...document.querySelectorAll('.nav-links a')];
    const map=links.map(a=>({a,sec:document.querySelector(a.getAttribute('href'))})).filter(x=>x.sec);
    const spy=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting){ links.forEach(l=>l.classList.remove('active')); const m=map.find(x=>x.sec===e.target); if(m)m.a.classList.add('active'); } }); },{threshold:0.4,rootMargin:'-30% 0px -50% 0px'});
    map.forEach(x=>spy.observe(x.sec));
    const btn=document.querySelector('.menu-btn'), menu=document.querySelector('.nav-links');
    if(btn) btn.addEventListener('click', ()=> menu.classList.toggle('open'));
    if(menu) menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
  })();

  /* ---------- 3D tilt on project cards ---------- */
  (function(){
    if(reduce || matchMedia('(pointer:coarse)').matches) return;
    document.querySelectorAll('[data-tilt]').forEach(card=>{
      let rect;
      card.addEventListener('pointerenter',()=>{ rect=card.getBoundingClientRect(); });
      card.addEventListener('pointermove',e=>{ if(!rect)rect=card.getBoundingClientRect(); const px=(e.clientX-rect.left)/rect.width, py=(e.clientY-rect.top)/rect.height; const rx=(0.5-py)*8, ry=(px-0.5)*10; card.style.transform=`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`; card.style.setProperty('--mx',(px*100)+'%'); card.style.setProperty('--my',(py*100)+'%'); });
      card.addEventListener('pointerleave',()=>{ card.style.transform=''; });
    });
  })();

  /* ---------- text scramble ---------- */
  (function(){
    const chars='ABCDEFGHJKLMNPQRSTUVWXYZ#$%&*<>/[]{}01';
    document.querySelectorAll('[data-scramble]').forEach(el=>{
      const final=el.getAttribute('data-scramble'); let frame=0,raf;
      let final2=final;
      function run(){ let out='',done=0; for(let i=0;i<final2.length;i++){ if(final2[i]===' '){out+=' ';done++;continue;} if(i<frame/2.4){out+=final2[i];done++;} else out+=chars[Math.floor(Math.random()*chars.length)]; } el.textContent=out; frame++; if(done<final2.length) raf=requestAnimationFrame(run); else el.textContent=final2; }
      if(!window.__scramble) window.__scramble=(w)=>{ final2=w; frame=0; cancelAnimationFrame(raf); run(); };
      if(reduce){ el.textContent=final; return; }
      const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ frame=0; cancelAnimationFrame(raf); run(); io.unobserve(el); } }),{threshold:0.5});
      io.observe(el);
    });
  })();

})();
