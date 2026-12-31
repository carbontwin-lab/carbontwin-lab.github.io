// CarbonPortrait: light and dark, menu, plant-to-twin scroll, step gallery, entrances.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = v => Math.min(1, Math.max(0, v));

  // 0. Light and dark: the device decides until the visitor uses the switch
  const mode = document.querySelector('.mode'), night = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : night.matches;
  const show = () => { root.classList.toggle('is-dark', isDark()); mode.setAttribute('aria-pressed', isDark()); };
  mode.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('ct-theme', root.dataset.theme); } catch (e) {}
    show();
  });
  night.addEventListener('change', show); show();
  new MutationObserver(show).observe(root, { attributeFilter: ['data-theme'] });

  // The language links are remembered, so the home page opens in the visitor's language next time
  document.querySelectorAll('.lang a').forEach(a => a.addEventListener('click', () => {
    try { localStorage.setItem('ct-lang', a.dataset.lang); } catch (e) {}
    a.hash = location.hash;
  }));

  // 1. Phone menu
  const menu = document.querySelector('.menu'), nav = document.getElementById('nav');
  const open = on => { nav.classList.toggle('open', on); menu.setAttribute('aria-expanded', on); };
  menu.addEventListener('click', () => open(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) open(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { open(false); menu.focus(); } });

  // 2. The plant turns into its digital twin while the page scrolls
  const stage = document.querySelector('.stage');
  if (stage && !reduce) {
    root.classList.add('scrub');
    const first = stage.querySelector('.first');
    let queued = false;
    const draw = () => {
      queued = false;
      const p = clamp(-stage.getBoundingClientRect().top / (stage.offsetHeight - innerHeight));
      const wipe = clamp((p - .2) / .45);
      const set = (k, v) => stage.style.setProperty(k, v.toFixed(4));
      set('--p', p); set('--m', clamp(p / .25)); set('--w', wipe);
      set('--e', clamp(Math.min(wipe, 1 - wipe) * 12)); set('--s', clamp((p - .5) / .18));
      first.classList.toggle('gone', p > .17);
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
  }

  // 3. Arrows of the step gallery (right-to-left pages scroll the other way)
  document.querySelectorAll('.gallery').forEach(g => {
    const buttons = [...g.parentElement.querySelectorAll('.arrows button')];
    const state = () => {
      const at = Math.abs(g.scrollLeft), max = g.scrollWidth - g.clientWidth;
      buttons.forEach(b => { b.disabled = b.dataset.go < 0 ? at < 4 : at > max - 4; });
    };
    buttons.forEach(b => b.addEventListener('click', () => g.scrollBy({
      left: b.dataset.go * (root.dir === 'rtl' ? -1 : 1) * (g.firstElementChild.offsetWidth + 20) * 2, behavior: reduce ? 'auto' : 'smooth' })));
    g.addEventListener('scroll', state, { passive: true }); addEventListener('resize', state); state();
  });

  // 4. Sections come in quietly
  const els = document.querySelectorAll('.reveal, .stagger, .band .panel.wide, .band h2, .band .lead');
  els.forEach(e => {
    if (!e.classList.contains('stagger')) e.classList.add('reveal');
    else [...e.children].forEach((c, i) => c.style.setProperty('--d', i * 80 + 'ms'));
  });
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
  }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
  els.forEach(e => io.observe(e));
})();
