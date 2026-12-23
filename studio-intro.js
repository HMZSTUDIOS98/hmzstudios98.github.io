(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const marker = 'hmz-studio-intro';
  if (nav?.type === 'back_forward' || (nav?.type !== 'reload' && window.name === marker)) return;
  window.name = marker;
  const base = new URL('.', document.currentScript.src);
  const sound = new Audio(new URL('assets/spawn-intro.mp3', base));
  sound.volume = .55;
  const dialog = document.createElement('dialog');
  dialog.className = 'studio-intro';
  dialog.setAttribute('aria-label', 'HMZSTUDIOS açılışı');
  dialog.innerHTML = `
    <div class="si-scene" aria-hidden="true">
      <div class="si-grid"></div><div class="si-halo"></div>
      <div class="si-spawn"><img src="${new URL('assets/forsaken-spawn.webp', base)}" alt=""></div>
      <div class="si-project si-browser"><div class="si-icon"><img src="${new URL('assets/pyvoyager-logo.webp', base)}" alt=""></div>
        <svg class="si-detail" viewBox="0 0 100 32" fill="none" stroke="currentColor"><rect x="10" y="6" width="80" height="23" rx="4"/><path d="M15 13h70M21 10h12m5 0h12"/></svg><span>PyVoyager</span></div>
      <div class="si-project si-disk"><div class="si-icon"><img src="${new URL('assets/hmztohdd-logo.webp', base)}" alt=""></div>
        <svg class="si-detail" viewBox="0 0 100 32" fill="none" stroke="currentColor"><ellipse cx="50" cy="9" rx="30" ry="7"/><path d="M20 9v14c0 9 60 9 60 0V9M20 16c0 9 60 9 60 0"/></svg><span>HMZtoHDD</span></div>
      <div class="si-brand"><img src="${new URL('assets/hmzstudios-logo.webp', base)}" alt=""></div>
    </div>
    <div class="si-progress" aria-hidden="true"><i></i></div>
    <button type="button" class="si-skip">Açılışı geç →</button>`;
  document.body.append(dialog);
  let closed = false, playing = false, pending = false;
  const events = ['click', 'pointerup', 'touchend', 'keyup'];
  function detach() { events.forEach(type => document.removeEventListener(type, gesture, true)); }
  function play() {
    if (closed || playing || pending) return;
    pending = true;
    sound.play().then(() => {
      if (closed) { sound.pause(); return; }
      playing = true;
      detach();
    }).catch(() => {}).finally(() => { pending = false; });
  }
  function gesture(event) { if (event.isTrusted && !event.repeat) play(); }
  dialog.showModal();
  events.forEach(type => document.addEventListener(type, gesture, true));
  play();
  const timer = setTimeout(() => dialog.close(), 5000);
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    closed = true;
    clearTimeout(timer);
    detach();
    sound.pause();
    dialog.remove();
  }, { once: true });
  window.addEventListener('pageshow', e => { if (e.persisted && dialog.open) dialog.close(); }, { once: true });
})();
