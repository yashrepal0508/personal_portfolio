/* ============ Blog interactions ============ */
(function(){
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* nav scrolled state */
  const nav=document.querySelector('nav');
  if(nav) addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>20),{passive:true});

  /* mobile menu */
  const mb=document.querySelector('.menu-btn'), menu=document.querySelector('.nav-links');
  if(mb&&menu){ mb.addEventListener('click',()=>menu.classList.toggle('open')); }

  /* scroll progress bar */
  const bar=document.querySelector('.progress-bar');
  if(bar){
    const upd=()=>{ const h=document.documentElement.scrollHeight-innerHeight; bar.style.width=(h>0?(scrollY/h*100):0)+'%'; };
    addEventListener('scroll',upd,{passive:true}); addEventListener('resize',upd); upd();
  }

  /* fade head aurora on scroll (article) */
  const ha=document.querySelector('.head-aurora');
  if(ha) addEventListener('scroll',()=>{ ha.style.opacity=Math.max(0,0.5-scrollY/600); },{passive:true});

  /* 3D tilt on cards */
  if(!reduce && !matchMedia('(pointer:coarse)').matches){
    document.querySelectorAll('[data-tilt]').forEach(card=>{
      let rect;
      card.addEventListener('pointerenter',()=>rect=card.getBoundingClientRect());
      card.addEventListener('pointermove',e=>{ if(!rect)rect=card.getBoundingClientRect();
        const px=(e.clientX-rect.left)/rect.width, py=(e.clientY-rect.top)/rect.height;
        card.style.transform=`perspective(1000px) rotateX(${(0.5-py)*6}deg) rotateY(${(px-0.5)*8}deg) translateY(-3px)`;
        card.style.setProperty('--mx',px*100+'%'); card.style.setProperty('--my',py*100+'%'); });
      card.addEventListener('pointerleave',()=>card.style.transform='');
    });
  }

  /* reveal */
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.1,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  /* ---------- tag filtering (index) ---------- */
  const chips=document.querySelectorAll('.filter-chip');
  if(chips.length){
    const cards=[...document.querySelectorAll('.post-card')];
    chips.forEach(ch=>ch.addEventListener('click',()=>{
      chips.forEach(c=>c.classList.remove('active')); ch.classList.add('active');
      const f=ch.dataset.filter;
      cards.forEach(card=>{
        const tags=(card.dataset.tags||'').split(',');
        const match=(f==='all')||tags.includes(f);
        card.classList.toggle('dim',!match);
        card.style.pointerEvents=match?'':'none';
      });
    }));
  }

  /* ---------- TOC scrollspy (article) ---------- */
  const toc=document.querySelector('.toc');
  if(toc){
    const links=[...toc.querySelectorAll('a')];
    const map=links.map(a=>({a,sec:document.querySelector(a.getAttribute('href'))})).filter(x=>x.sec);
    const spy=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting){ links.forEach(l=>l.classList.remove('active')); const m=map.find(x=>x.sec===e.target); if(m)m.a.classList.add('active'); } }); },{rootMargin:'-20% 0px -70% 0px'});
    map.forEach(x=>spy.observe(x.sec));
  }

  /* ---------- copy link ---------- */
  function toast(msg){ let t=document.querySelector('.toast'); if(!t){ t=document.createElement('div'); t.className='toast'; document.body.appendChild(t);} t.textContent=msg; t.classList.add('show'); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('show'),1900); }
  document.querySelectorAll('[data-copy]').forEach(btn=>{
    btn.addEventListener('click',async()=>{
      try{ await navigator.clipboard.writeText(location.href); }catch(e){}
      btn.classList.add('copied'); const label=btn.querySelector('.lbl'); const old=label?label.textContent:''; if(label)label.textContent='Copied';
      toast('Link copied to clipboard');
      setTimeout(()=>{ btn.classList.remove('copied'); if(label)label.textContent=old||'Copy link'; },1800);
    });
  });
})();
