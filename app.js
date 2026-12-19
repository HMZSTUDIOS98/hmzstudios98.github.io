(() => {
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
