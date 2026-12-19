(() => {
  if (typeof HTMLDialogElement !== 'undefined' &&
      typeof HTMLDialogElement.prototype.showModal === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const intro = document.createElement('dialog');
    intro.className = 'studio-intro';
    intro.setAttribute('aria-labelledby', 'intro-title');
    intro.innerHTML = `
      <div class="intro-scene" aria-hidden="true">
        <div class="intro-beam"></div>
        <div class="intro-orbit orbit-outer"></div>
        <div class="intro-orbit orbit-inner"></div>
        <div class="intro-stars"></div>
      </div>
      <div class="intro-content">
        <div class="intro-emblem">
          <img class="intro-spawn" src="assets/forsaken-spawn.webp" alt="" width="96" height="96">
        </div>
        <p class="intro-kicker">Bağımsız yazılım stüdyosu</p>
        <h2 id="intro-title">HMZSTUDIOS</h2>
        <p class="intro-caption">Hoş geldiniz.</p>
        <div class="intro-progress" aria-hidden="true"><span></span></div>
        <button class="intro-skip" type="button">Açılışı geç →</button>
      </div>`;
    const stars = intro.querySelector('.intro-stars');
    for (let i = 0; i < 24; i++) {
      const star = document.createElement('i');
      star.style.setProperty('--x', `${(i * 37 + 11) % 100}%`);
      star.style.setProperty('--y', `${(i * 53 + 7) % 100}%`);
      star.style.setProperty('--delay', `${(i % 6) * 0.22}s`);
      stars.appendChild(star);
    }
    document.body.appendChild(intro);
    intro.showModal();
    const timer = window.setTimeout(() => intro.close(), 6000);
    intro.querySelector('.intro-skip').addEventListener('click', () => intro.close());
    intro.addEventListener('close', () => {
      window.clearTimeout(timer);
      intro.remove();
    }, { once: true });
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
