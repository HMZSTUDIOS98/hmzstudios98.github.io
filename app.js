(() => {
  const intro = document.getElementById('studio-intro');
  if (intro && typeof intro.showModal === 'function') {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const key = 'hmz-studio-intro-seen';
    let seen = false;
    try { seen = sessionStorage.getItem(key) === '1'; } catch (error) {}
    if (!seen && !reducedMotion.matches) {
      intro.showModal();
      try { sessionStorage.setItem(key, '1'); } catch (error) {}
      const timer = window.setTimeout(() => intro.close(), 5000);
      intro.querySelector('.intro-skip').addEventListener('click', () => intro.close());
      intro.addEventListener('close', () => window.clearTimeout(timer), { once: true });
    }
  }

  // 1. Mobile Nav & Active Link
  const btn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  const toTop = document.querySelector('.to-top');

  if (btn && nav) {
    const close = () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    };
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });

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

})();
