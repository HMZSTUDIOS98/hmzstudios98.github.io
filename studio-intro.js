(() => {
  'use strict';

  const root = document.documentElement;
  const marker = 'hmz-studio-intro';
  const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];

  const finishIntro = () => {
    root.classList.remove('intro-pending');
    root.classList.add('intro-revealed');
  };

  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    finishIntro();
    return;
  }

  if (nav && nav.type === 'back_forward') {
    root.classList.remove('intro-pending');
    return;
  }

  if ((!nav || nav.type !== 'reload') && window.name === marker) {
    root.classList.remove('intro-pending');
    return;
  }

  window.name = marker;

  const base = new URL('.', (document.currentScript && document.currentScript.src) || location.href);
  const sound = new Audio(new URL('assets/spawn-intro.mp3', base));
  sound.volume = 0.55;

  const dialog = document.createElement('dialog');
  dialog.className = 'studio-intro';
  dialog.setAttribute('aria-label', 'HMZSTUDIOS açılışı');
  dialog.innerHTML = `
    <div class="si-scene" aria-hidden="true">
      <div class="si-grid"></div>
      <div class="si-halo"></div>
      <div class="si-halo-inner"></div>
      <div class="si-spawn">
        <img src="${new URL('assets/forsaken-spawn.webp?v=hd', base)}" alt="">
      </div>
      <div class="si-products">
        <div class="si-project si-launcher">
          <div class="si-icon"><img src="${new URL('assets/hmzlauncher-logo.png', base)}" alt=""></div>
          <span>HMZLauncher</span>
          <small>Başlatıcı</small>
        </div>
        <div class="si-project si-browser">
          <div class="si-icon"><img src="${new URL('assets/pyvoyager-logo.webp', base)}" alt=""></div>
          <span>PyVoyager</span>
          <small>Tarayıcı</small>
        </div>
        <div class="si-project si-disk">
          <div class="si-icon"><img src="${new URL('assets/hmztohdd-logo.webp', base)}" alt=""></div>
          <span>HMZtoHDD</span>
          <small>Sistem Aracı</small>
        </div>
      </div>
      <div class="si-brand">
        <img src="${new URL('assets/hmzstudios-logo.webp', base)}" alt="">
        <p class="si-tagline">Bağımsız Yazılım Stüdyosu</p>
      </div>
    </div>
    <div class="si-progress" aria-hidden="true"><i></i></div>
    <button type="button" class="si-skip">Açılışı geç →</button>`;

  document.body.append(dialog);

  let closed = false;
  let playing = false;
  let pending = false;
  const events = ['click', 'pointerup', 'touchend', 'keyup'];

  function detach() {
    events.forEach((type) => document.removeEventListener(type, gesture, true));
  }

  function play() {
    if (closed || playing || pending) return;
    pending = true;
    sound.play().then(() => {
      if (closed) {
        sound.pause();
        return;
      }
      playing = true;
      detach();
    }).catch(() => {}).finally(() => {
      pending = false;
    });
  }

  function gesture(event) {
    if (event.isTrusted && !event.repeat) play();
  }

  try {
    dialog.showModal();
  } catch {
    dialog.remove();
    finishIntro();
    return;
  }

  events.forEach((type) => document.addEventListener(type, gesture, true));
  play();

  const timer = window.setTimeout(() => {
    if (dialog.open) dialog.close();
  }, 4800);

  dialog.querySelector('.si-skip').addEventListener('click', () => {
    if (dialog.open) dialog.close();
  });

  dialog.addEventListener('close', () => {
    closed = true;
    window.clearTimeout(timer);
    detach();
    sound.pause();
    dialog.remove();
    finishIntro();
  }, { once: true });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted && dialog.open) dialog.close();
  }, { once: true });
})();
