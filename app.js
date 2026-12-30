(() => {
  'use strict';

  const btn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  const toTop = document.querySelector('.to-top');

  if (btn && nav) {
    const closeNav = () => {
      if (!nav.classList.contains('open')) return;
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Menüyü aç');
    };

    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        btn.focus();
      }
    });

    document.addEventListener('pointerdown', (event) => {
      if (!nav.contains(event.target) && !btn.contains(event.target)) {
        closeNav();
      }
    });

    const drawerMedia = window.matchMedia('(max-width: 960px)');
    const handleViewportChange = (event) => {
      if (!event.matches) closeNav();
    };
    if (typeof drawerMedia.addEventListener === 'function') {
      drawerMedia.addEventListener('change', handleViewportChange);
    } else if (typeof drawerMedia.addListener === 'function') {
      drawerMedia.addListener(handleViewportChange);
    }

    const normalizePath = (p) => {
      let path = (p || '/').toLowerCase().replace(/index\.html$/, '');
      if (!path.startsWith('/')) path = '/' + path;
      if (!path.endsWith('/')) path += '/';
      return path;
    };
    const current = normalizePath(location.pathname);
    nav.querySelectorAll('a[data-page]').forEach((link) => {
      const target = normalizePath(link.dataset.page);
      const isCurrent = target === current;
      link.classList.toggle('active', isCurrent);
      if (isCurrent) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (toTop) {
    const syncTop = () => {
      toTop.classList.toggle('visible', window.scrollY > 320);
    };
    window.addEventListener('scroll', syncTop, { passive: true });
    syncTop();
  }
})();
