// CarbonTwin Lab: logo pixels, opening transition, scroll reveals.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Pixels of the mark: a ring dissolving into data
  document.querySelectorAll('g.px').forEach(g => {
    let h = '';
    for (let i = 0; i < 9; i++) {
      const a = (-90 + 180 * (i + 0.5) / 9) * Math.PI / 180, s = 40 - 2.8 * i;
      const x = 220 + 140 * Math.cos(a), y = 220 + 140 * Math.sin(a);
      h += `<rect style="--i:${i}" x="${(x - s / 2).toFixed(1)}" y="${(y - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="5" fill="${i < 5 ? '#7FE0D6' : '#14A098'}"/>`;
    }
    g.innerHTML = h;
  });

  // 2. Opening transition (once per visit)
  const intro = document.getElementById('intro');
  const ready = () => root.classList.add('ready');
  if (intro && !root.classList.contains('no-intro')) {
    root.classList.add('intro-on');
    const end = () => {
      if (!root.classList.contains('intro-on')) return;
      root.classList.remove('intro-on');
      root.classList.add('intro-out');
      try { sessionStorage.setItem('ct-intro', '1'); } catch (e) {}
      setTimeout(ready, 250);
      setTimeout(() => { intro.remove(); root.classList.remove('intro-out'); }, 1100);
    };
    setTimeout(end, 2500);
    intro.addEventListener('click', end);
    addEventListener('keydown', end, { once: true });
  } else {
    if (intro) intro.remove();
    requestAnimationFrame(ready);
  }

  // 3. Header shadow after scrolling
  const top = document.querySelector('.top');
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // 4. Reveal sections as they enter the view
  const els = document.querySelectorAll('.reveal, .stagger, .band h2, .band .lead, .steps, .methods, .eq');
  els.forEach(e => {
    if (!e.classList.contains('stagger')) e.classList.add('reveal');
    [...(e.classList.contains('stagger') ? e.children : [])].forEach((c, i) => c.style.setProperty('--d', i * 90 + 'ms'));
  });
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(e => io.observe(e));
})();
