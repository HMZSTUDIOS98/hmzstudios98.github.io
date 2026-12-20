(() => {
  const stage = document.querySelector('.character-stage');
  if (!stage) return;
  const button = stage.querySelector('.scene-toggle');
  const label = stage.querySelector('.scene-label');
  const line = stage.querySelector('.scene-line');
  const scenes = [
    ['calm', 'HMZAZURE', 'Buyur, önce sen konuş. Dinliyorum.', 4500],
    ['tease', 'REVENGER', 'Güzel. Önce intikam listemin başlığını okuyayım.', 4500],
    ['tease', 'REVENGER', 'Birinci madde… seni yine gülümsetemedim!', 4000],
    ['warning', 'HMZAZURE', 'Bir şaka daha yapmadan önce iyi düşün.', 4000],
    ['flare', 'REVENGER', 'Peki. Listeyi alfabetik sıraya koydum!', 3500],
    ['settle', 'HMZAZURE', 'Derin bir nefes. Baştan başlayalım.', 4000]
  ];
  let index = 0, timer, paused = false;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function show() {
    const [state, speaker, text, duration] = scenes[index];
    stage.dataset.scene = state;
    label.textContent = speaker;
    line.textContent = text;
    if (!paused && !document.hidden && !motion.matches) {
      timer = setTimeout(() => { index = (index + 1) % scenes.length; show(); }, duration);
    }
  }
  function sync() {
    clearTimeout(timer);
    stage.classList.toggle('is-paused', paused || document.hidden);
    show();
  }
  button.addEventListener('click', () => {
    paused = !paused;
    button.setAttribute('aria-pressed', String(paused));
    button.textContent = paused ? 'Hareketi başlat' : 'Hareketi durdur';
    sync();
  });
  stage.querySelector('.scene-replay').addEventListener('click', () => {
    index = 0;
    paused = false;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = 'Hareketi durdur';
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  sync();
})();
