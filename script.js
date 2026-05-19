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
})();
