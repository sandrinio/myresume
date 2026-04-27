/* =========================================================
   Sandro Suladze — resume site interactions
   - live Tbilisi clock
   - custom cursor (pointer:fine only)
   - scroll reveals (IntersectionObserver)
   - magnetic buttons
   - mouse-follow hero gradient
   ========================================================= */

(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // -------- live Tbilisi clock --------
  const clockEl = document.getElementById('clock');
  function pad(n) { return String(n).padStart(2, '0'); }
  function updateClock() {
    if (!clockEl) return;
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Tbilisi',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).formatToParts(new Date());
      const get = (t) => parts.find(p => p.type === t)?.value || '00';
      clockEl.textContent = `Tbilisi · ${get('hour')}:${get('minute')}:${get('second')}`;
    } catch {
      const d = new Date();
      clockEl.textContent = `Tbilisi · ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // -------- footer year --------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // -------- custom cursor --------
  if (fine && !reduced) {
    const cursor = document.querySelector('.cursor');
    if (cursor) {
      let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      let tx = cx, ty = cy;
      window.addEventListener('mousemove', (e) => {
        tx = e.clientX;
        ty = e.clientY;
      }, { passive: true });

      const tick = () => {
        cx += (tx - cx) * 0.2;
        cy += (ty - cy) * 0.2;
        cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);

      const hoverTargets = 'a, button, .stat, .stack-block, .entry, .hero-tags span, .chips li';
      document.querySelectorAll(hoverTargets).forEach((el) => {
        el.addEventListener('mouseenter', () => document.body.classList.add('is-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('is-hover'));
      });
    }
  }

  // -------- scroll reveals --------
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          // small stagger across siblings entering together
          setTimeout(() => e.target.classList.add('in'), i * 70);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // -------- magnetic buttons --------
  if (fine && !reduced) {
    const strength = 0.22;
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // -------- mouse-follow hero gradient --------
  if (fine && !reduced) {
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
      let raf = null;
      window.addEventListener('mousemove', (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const x = (e.clientX / window.innerWidth) * 100;
          const y = (e.clientY / window.innerHeight) * 100;
          heroBg.style.background = `
            radial-gradient(45% 35% at ${x}% ${y}%, rgba(201,247,63,0.13), transparent 60%),
            radial-gradient(60% 50% at 70% 20%, rgba(201,247,63,0.05), transparent 60%),
            radial-gradient(40% 40% at 20% 80%, rgba(80,140,255,0.04), transparent 60%)`;
          raf = null;
        });
      }, { passive: true });
    }
  }
})();
