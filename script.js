/* =========================================================
   Sandro Suladze — Resume (Monograph)
   Interactions: Tbilisi clock + scroll reveals
   Everything else is type doing its job.
   ========================================================= */

(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- live Tbilisi clock ----
  const clockEl = document.getElementById('clock');
  function pad(n) { return String(n).padStart(2, '0'); }
  function updateClock() {
    if (!clockEl) return;
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Tbilisi',
        hour12: false,
        hour: '2-digit', minute: '2-digit', second: '2-digit',
      }).formatToParts(new Date());
      const get = t => parts.find(p => p.type === t)?.value || '00';
      clockEl.textContent = `${get('hour')}:${get('minute')}:${get('second')}`;
    } catch {
      const d = new Date();
      clockEl.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // ---- year ----
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  // ---- reveals ----
  const els = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('in'), Math.min(i, 4) * 60);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add('in'));
  }

  // ---- theme switcher ----
  // The pre-paint script in index.html already applied the saved theme and
  // exposed the font map; this only handles switching after load.
  const FONTS = window.SOULA_FONTS || {};
  const LABELS = {
    original: '<em>Instrument Serif</em>, <em>Source Serif 4</em> &amp; <em>JetBrains Mono</em>',
    graphite: '<em>Fraunces</em>, <em>Newsreader</em> &amp; <em>IBM Plex Mono</em>',
    bone:     '<em>Bodoni Moda</em>, <em>Spectral</em> &amp; <em>IBM Plex Mono</em>',
    slate:    '<em>Instrument Sans</em>, <em>Literata</em> &amp; <em>IBM Plex Mono</em>',
  };

  const fontline = document.getElementById('fontline');
  const themeBtns = document.querySelectorAll('[data-theme-btn]');

  // A theme's webfonts are only fetched the first time it is chosen —
  // shipping all four families up front costs ~1MB for three unused sets.
  function ensureFont(theme) {
    if (!FONTS[theme]) return;
    if (document.querySelector(`link[data-theme-font="${theme}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS[theme];
    link.setAttribute('data-theme-font', theme);
    document.head.appendChild(link);
  }

  function applyTheme(theme) {
    ensureFont(theme);
    if (theme === 'original') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', theme);
    if (fontline && LABELS[theme]) fontline.innerHTML = LABELS[theme];
    themeBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeBtn === theme)));
    try { localStorage.setItem('soula-theme', theme); } catch (e) { /* private mode */ }
  }

  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeBtn));
  });

  applyTheme(window.SOULA_THEME || 'slate');

  // ---- export to PDF ----
  // Reveals sit at opacity:0 until scrolled into view, so anything the
  // reader hasn't reached yet would print blank. Unhide everything before
  // the browser takes its print snapshot — Cmd+P included, not just the
  // button.
  const unhideAll = () => els.forEach(el => el.classList.add('in'));
  window.addEventListener('beforeprint', unhideAll);

  const printMq = window.matchMedia && window.matchMedia('print');
  if (printMq) {
    const onPrint = e => { if (e.matches) unhideAll(); };
    if (printMq.addEventListener) printMq.addEventListener('change', onPrint);
    else if (printMq.addListener) printMq.addListener(onPrint);
  }

  const exportBtn = document.querySelector('[data-export]');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      unhideAll();
      window.print();
    });
  }
})();
