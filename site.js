/* Loaded in <head>: the class must exist before first paint so the mobile menu never flashes open. */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- mobile menu ---------- */
  const btn = document.querySelector('.menu-btn');
  const menu = document.querySelector('.nav-links');
  if (btn && menu) {
    const setOpen = open => {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); btn.focus(); }
    });
  }

  /* ---------- current section in nav / table of contents ---------- */
  const spy = (links, rootMargin) => {
    const bySection = new Map();
    links.forEach(a => {
      const target = document.getElementById(a.dataset.spy || a.hash.slice(1));
      if (target) bySection.set(target, a);
    });
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      const link = bySection.get(e.target);
      if (e.isIntersecting) {
        links.forEach(l => l.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
      }
    }), { rootMargin });
    bySection.forEach((_, target) => io.observe(target));
  };
  if (document.body.dataset.page === 'home') spy($$('.nav-links a'), '-45% 0px -50% 0px');

  const toc = document.querySelector('.toc');
  if (toc) {
    spy($$('a', toc), '-15% 0px -70% 0px');
    if (matchMedia('(max-width:60rem)').matches) toc.open = false;
  }

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero: pick a topic, the matching documents light up, the answer is held up ---------- */
  const scene = document.querySelector('.scene');
  if (scene) {
    const hold = scene.querySelector('.hold');
    const answer = scene.querySelector('.answer');
    const buttons = $$('.pick button');
    let swap;
    const light = topic => {
      let n = 0;
      $$('.doc', scene).forEach(d => {
        const lit = d.dataset.t === topic;
        d.style.setProperty('--d', lit ? `${n++ * 55}ms` : '0ms');
        d.classList.toggle('lit', lit);
      });
    };
    const show = b => {
      answer.children[0].textContent = b.textContent;
      answer.children[1].textContent = b.dataset.text;
      hold.classList.remove('down');
    };
    buttons.forEach(b => b.addEventListener('click', () => {
      buttons.forEach(o => o.setAttribute('aria-pressed', o === b));
      light(b.dataset.topic);
      clearTimeout(swap);
      if (calm) return show(b);
      hold.classList.add('down');
      scene.classList.remove('pop');
      void scene.offsetWidth;
      scene.classList.add('pop');
      swap = setTimeout(show, 380, b);
    }));
    setTimeout(light, calm ? 0 : 1150, buttons.find(b => b.getAttribute('aria-pressed') === 'true').dataset.topic);
  }

  /* ---------- eyes follow a mouse pointer ---------- */
  if (!calm && matchMedia('(pointer: fine)').matches) {
    $$('.figure:not(.reader)').forEach(fig => {
      const eyes = fig.querySelector('.pupils');
      const glasses = fig.querySelector('.lids');
      let queued = false;
      addEventListener('pointermove', e => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          const r = glasses.getBoundingClientRect();
          if (r.bottom < 0 || r.top > innerHeight) return;
          const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          const k = Math.min(1, Math.hypot(dx, dy) / 160) / (Math.hypot(dx, dy) || 1);
          eyes.setAttribute('transform', `translate(${(dx * k * 5).toFixed(1)} ${(dy * k * 3.2).toFixed(1)})`);
        });
      }, { passive: true });
    });
  }

  /* ---------- tabs, highlights and diagrams play when they scroll into view ---------- */
  if (!calm) {
    const once = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach(e => {
      const el = e.target.classList.contains('sec') ? e.target.querySelector('.tab') : e.target;
      el.classList.remove('wait');
      if (el.matches('.diagram,.waver')) el.classList.add('play');
      once.unobserve(e.target);
    }), { threshold: 0, rootMargin: '0px 0px -15% 0px' });
    $$('.sec').forEach(s => { s.querySelector('.tab').classList.add('wait'); once.observe(s); });
    $$('.about-lead mark').forEach(m => { m.classList.add('wait'); once.observe(m); });
    $$('.diagram,.waver').forEach(d => once.observe(d));
    $$('.diagram').forEach(d => (d.closest('.project,.featured') || d).addEventListener('pointerenter', () => {
      if (d.getAnimations({ subtree: true }).length) return;
      d.classList.remove('play');
      void d.offsetWidth;
      d.classList.add('play');
    }));
  }

  /* ---------- scroll reveal ---------- */
  if (!calm) {
    const io = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, i) => {
      e.target.style.setProperty('--delay', `${i * 70}ms`);
      e.target.classList.add('in');
      io.unobserve(e.target);
    }), { threshold: 0.15 });
    $$('[data-reveal]').forEach(el => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------- blog filter ---------- */
  const chips = $$('.filter-chip');
  const posts = $$('[data-tags]');
  const empty = document.querySelector('.no-posts');
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.setAttribute('aria-pressed', c === chip));
    const tag = chip.dataset.filter;
    posts.forEach(p => {
      p.hidden = tag !== 'all' && !p.dataset.tags.split(',').includes(tag);
      p.classList.add('in');
    });
    empty.hidden = posts.some(p => !p.hidden);
  }));

  /* ---------- copy link ---------- */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    let msg = 'Copied';
    try { await navigator.clipboard.writeText(location.href); } catch { msg = 'Copy failed'; }
    b.textContent = msg;
    setTimeout(() => { b.textContent = 'Copy link'; }, 1800);
  }));
});
