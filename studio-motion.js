(() => {
  const button = document.querySelector('.scene-toggle');
  const scene = button?.closest('.hero-art');
  if (!scene) return;
  button.addEventListener('click', () => {
    const paused = scene.classList.toggle('is-paused');
    button.setAttribute('aria-pressed', String(paused));
    button.textContent = paused ? 'Hareketi başlat' : 'Hareketi durdur';
  });
})();
