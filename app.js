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

  // 2. Forsaken Spawn × Pibby Breach Intro
  const intro = document.getElementById('spawn-intro');
  const skipBtn = document.getElementById('spawn-skip');
  if (intro) {
    const hideIntro = () => intro.classList.add('is-hidden');
    if (skipBtn) skipBtn.addEventListener('click', hideIntro);
    setTimeout(hideIntro, 2600);
  }

  // 3. Live Pibby Static & Corruption Pixel Canvas (12fps battery-friendly)
  const canvas = document.getElementById('pibby-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const palette = ['#ff1e7a', '#9d4edd', '#00f5d4', '#160b24', '#ffffff'];
    let w = 0;
    let h = 0;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let last = 0;
    const draw = (ts) => {
      requestAnimationFrame(draw);
      if (ts - last < 95) return;
      last = ts;

      ctx.clearRect(0, 0, w, h);
      const blocks = w < 600 ? 22 : 42;
      for (let i = 0; i < blocks; i++) {
        const edgeCluster = Math.random() < 0.72;
        const x = edgeCluster
          ? (Math.random() < 0.5 ? Math.random() * w * 0.24 : w - Math.random() * w * 0.24)
          : Math.random() * w;
        const y = Math.random() * h;
        const bw = 4 + Math.random() * 26;
        const bh = 2 + Math.random() * 10;
        ctx.fillStyle = palette[(Math.random() * palette.length) | 0];
        ctx.globalAlpha = 0.25 + Math.random() * 0.55;
        ctx.fillRect(x, y, bw, bh);
      }
      ctx.globalAlpha = 1;
    };
    requestAnimationFrame(draw);
  }
})();
