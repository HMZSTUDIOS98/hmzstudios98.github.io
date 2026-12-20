(() => {
  // 1. Mobile Nav & Active Link
  const btn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  const toTop = document.querySelector('.to-top');

  if (btn && nav) {
    const close = () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Menüyü aç');
    };
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        close();
        btn.focus();
      }
    });
    document.addEventListener('pointerdown', (e) => {
      if (!nav.contains(e.target) && !btn.contains(e.target)) close();
    });
    matchMedia('(max-width: 840px)').addEventListener('change', close);

    const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    nav.querySelectorAll('a[data-page]').forEach((a) => {
      if (a.dataset.page === current) a.classList.add('active');
    });
  }

  if (toTop) {
    const syncTop = () => toTop.classList.toggle('visible', window.scrollY > 320);
    window.addEventListener('scroll', syncTop, { passive: true });
    syncTop();
  }

  document.querySelectorAll('.voyager-demo').forEach((demo) => {
    const toggle = demo.querySelector('.voyager-pause');
    if (!toggle) return;
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const paused = demo.classList.toggle('is-paused');
      toggle.setAttribute('aria-pressed', String(paused));
      toggle.textContent = paused ? 'Oynat' : 'Durdur';
    });
  });

})();
