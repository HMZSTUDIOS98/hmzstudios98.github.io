(() => {
  'use strict';

  const root = document.documentElement;
  let timer;
  let showcase;

  const MEMES = [
    '"GLORY TO THE SPAWN" — Family Home For the Reborn tarikatında yeni sürüm her zaman oyma Spawn noktasında doğar; geliştirici "bende çalışıyordu" dese bile.',
    'Two Time’ın Ghostfire Dagger’ı ile Oblation çubuğu dolmadan üretim sunucusuna deploy atanlar, ikinci canı git revert ile arar.',
    'Two Time, Nightshade çiçekleriyle dolu tarlada Azure’u (Aspen) ikna ettiği gibi, biz de CSS’i tek satırda bozulmamaya ikna etmeye çalışıyoruz.',
    'Azurewrath — Sinbearer of Wrath: Tarikatın karanlık sırrını öğrenip kaçmaya çalışırken The Spectre tarafından diriltildi; tıpkı silindi sanılan eski bug’lar gibi.',
    'Followers of the Morning Star kayıtlarına göre Nightshade çiçeği Azure’un en sevdiği çiçekti; geliştiricinin en sevdiği şey ise tek seferde geçen build çıktısıdır.',
    'HMZLauncher notu: Oblation çubuğu gibi RAM kaydırıcısını da doğru ayarlamazsanız OptiFine + mod paketinde Spawn bile nefes alamaz.',
    'PyVoyager gerçeği: 38 sekme açıkken hangisinin Ghostfire gibi sessizce arkada kaldığını bulmak başlı başına bir ritüeldir.',
    'HMZtoHDD bilgeliği: ISO yazdırırken USB belleği yarıda çekmek, oyma Spawn noktasından doğamadan bağlantıyı kesmeye benzer.',
    'The Spectre bu yıl dönümünde kodu izliyor; ama merak etmeyin, bu sitede sıfır analiz takipçisi ve sıfır gizli veri toplama var.'
  ];

  const CHARACTER_LORE = {
    twotime: 'Two Time — Ghostfire Dagger ile Oblation barını doldurup oyma Spawn noktasında ikinci canla yeniden doğar. "Git geçmişi temiz görünse de Nightshade suçluluğu hâlâ orada."',
    azure: 'Azure (Aspen) — Spawn tarikatının karanlık sırrını çözüp kaçmak isterken Nightshade tarlasında feda edildi; The Spectre onu Azurewrath (Sinbearer of Wrath) olarak diriltti.'
  };

  let memeIndex = 0;

  function eventWindow(now) {
    const year = now.getUTCFullYear();
    for (const y of [year - 1, year]) {
      const start = Date.UTC(y, 11, 25);
      const end = Date.UTC(y + 1, 0, 25);
      if (now.getTime() >= start && now.getTime() < end) {
        return { active: true, next: end };
      }
    }
    return { active: false, next: Date.UTC(year, 11, 25) };
  }

  function mountShowcase() {
    const normPath = (location.pathname || '/').toLowerCase().replace(/index\.html$/, '');
    const isHome = normPath === '/' || normPath === '';
    const hero = document.querySelector('main .hero');
    if (!hero || !isHome || showcase) return;

    const studio = root.dataset.studio || 'HMZSTUDIOS';
    showcase = document.createElement('section');
    showcase.className = 'anniversary-showcase';
    showcase.setAttribute('aria-labelledby', 'anniversary-title');
    showcase.innerHTML = `
      <div class="anniv-sparks" aria-hidden="true">
        <span class="anniv-spark"></span>
        <span class="anniv-spark"></span>
        <span class="anniv-spark"></span>
        <span class="anniv-spark"></span>
        <span class="anniv-spark"></span>
      </div>
      <div class="anniversary-inner">
        <div class="anniversary-copy">
          <div class="anniversary-head">
            <img class="anniv-emblem" src="/assets/forsaken-spawn.webp?v=hd" alt="" width="40" height="40" aria-hidden="true">
            <div>
              <p class="anniversary-date">25 Aralık · 25 Ocak</p>
              <h2 id="anniversary-title">Forsaken Yıl Dönümü Etkinliği</h2>
            </div>
          </div>
          <p class="anniversary-lead">Family Home For the Reborn atmosferi, Nightshade tarlası ve Two Time ile Azure’un hikâyesinden ilham alan bir aylık özel tema.</p>
          <div class="anniversary-badges">
            <span class="anniv-badge">GLORY TO THE SPAWN</span>
            <span class="anniv-badge">Two Time · Oblation Hazır</span>
            <span class="anniv-badge">Azure · Azurewrath</span>
            <span class="anniv-badge" data-studio-badge></span>
          </div>
          <div class="anniversary-meme-box">
            <p class="anniversary-meme-text" id="anniversary-meme-text" aria-live="polite"></p>
            <button type="button" class="anniversary-meme-btn" id="anniversary-meme-btn">Yeni Forsaken Lore / Meme →</button>
          </div>
        </div>
        <div class="anniversary-art">
          <button type="button" class="anniv-portrait-card" data-character="twotime" aria-pressed="false">
            <img src="/assets/intro/two-time-portrait.webp" alt="Two Time">
            <span class="anniv-portrait-label">Two Time</span>
          </button>
          <button type="button" class="anniv-portrait-card" data-character="azure" aria-pressed="false">
            <img src="/assets/intro/azure-event.webp" alt="Azure">
            <span class="anniv-portrait-label">Azure</span>
          </button>
        </div>
      </div>`;

    hero.insertAdjacentElement('afterend', showcase);

    const studioBadge = showcase.querySelector('[data-studio-badge]');
    if (studioBadge) studioBadge.textContent = `${studio} × Forsaken`;
    const memeText = showcase.querySelector('#anniversary-meme-text');
    const memeBtn = showcase.querySelector('#anniversary-meme-btn');
    const portraits = [...showcase.querySelectorAll('.anniv-portrait-card')];

    const storageKey = 'hmz_anniv_meme_idx:' + studio;
    let lastIdx = -1;
    try { lastIdx = Number(sessionStorage.getItem(storageKey)); } catch (e) {}
    memeIndex = Math.floor(Math.random() * MEMES.length);
    if (MEMES.length > 1 && memeIndex === lastIdx) {
      memeIndex = (memeIndex + 1 + Math.floor(Math.random() * (MEMES.length - 1))) % MEMES.length;
    }
    try { sessionStorage.setItem(storageKey, String(memeIndex)); } catch (e) {}
    memeText.textContent = MEMES[memeIndex];

    const clearPortraits = () => {
      portraits.forEach((card) => card.setAttribute('aria-pressed', 'false'));
    };

    memeBtn.addEventListener('click', () => {
      memeIndex = (memeIndex + 1) % MEMES.length;
      clearPortraits();
      try { sessionStorage.setItem(storageKey, String(memeIndex)); } catch (e) {}
      memeText.textContent = MEMES[memeIndex];
    });

    portraits.forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.dataset.character;
        clearPortraits();
        card.setAttribute('aria-pressed', 'true');
        memeText.textContent = CHARACTER_LORE[key] || MEMES[0];
      });
    });
  }

  function update() {
    window.clearTimeout(timer);
    const now = new Date();
    const state = eventWindow(now);
    root.classList.toggle('anniversary-active', state.active);
    if (state.active) {
      mountShowcase();
    } else if (showcase) {
      showcase.remove();
      showcase = null;
    }
    timer = window.setTimeout(update, Math.min(state.next - now.getTime() + 50, 2147483647));
  }

  update();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) update();
  });
  window.addEventListener('pageshow', update);
})();
