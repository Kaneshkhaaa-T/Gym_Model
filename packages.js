/* ════════════════════════════════════════
   GYM BEAN — packages.js
════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ─────────────────── */
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let fx = 0, fy = 0, tx = 0, ty = 0;

  document.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    if (cursor) { cursor.style.left = tx + 'px'; cursor.style.top = ty + 'px'; }
  });
  (function tick() {
    fx += (tx - fx) * 0.12; fy += (ty - fy) * 0.12;
    if (follower) { follower.style.left = fx + 'px'; follower.style.top = fy + 'px'; }
    requestAnimationFrame(tick);
  })();

  /* ── NAVBAR ────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  /* ── HAMBURGER ─────────────────────── */
  const ham      = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (ham && navLinks) {
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('.nav-item').forEach(l =>
      l.addEventListener('click', () => {
        ham.classList.remove('open');
        navLinks.classList.remove('open');
      })
    );
  }

  /* ── SCROLL REVEAL ─────────────────── */
  const revObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal-fade, .reveal-card').forEach(el => revObs.observe(el));

  /* ── BILLING TOGGLE ────────────────── */
  const switchBtn = document.getElementById('billing-switch');
  const lbl3m     = document.getElementById('lbl-3m');
  const lblAnnual = document.getElementById('lbl-annual');

  let isAnnual = false;

  function updatePrices() {
    // Toggle switch visual
    switchBtn.classList.toggle('annual', isAnnual);

    // Bold the active label
    lbl3m.style.color     = isAnnual ? 'var(--offwhite)' : 'var(--white)';
    lblAnnual.style.color = isAnnual ? 'var(--white)'    : 'var(--offwhite)';

    // Swap price display on every plan card
    document.querySelectorAll('.price-3m').forEach(el => {
      el.classList.toggle('active', !isAnnual);
    });
    document.querySelectorAll('.price-annual').forEach(el => {
      el.classList.toggle('active', isAnnual);
    });

    // Animate price numbers
    document.querySelectorAll('.plan-price .amount').forEach(el => {
      const parent = el.closest('.price-3m, .price-annual');
      if (!parent || !parent.classList.contains('active')) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(-10px)';
      setTimeout(() => {
        el.style.transition = 'opacity .35s ease, transform .35s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 40);
    });
  }

  if (switchBtn) {
    switchBtn.addEventListener('click', () => {
      isAnnual = !isAnnual;
      updatePrices();
    });
  }

  // Also allow clicking the labels to toggle
  if (lbl3m)     lbl3m.addEventListener('click',     () => { isAnnual = false; updatePrices(); });
  if (lblAnnual) lblAnnual.addEventListener('click', () => { isAnnual = true;  updatePrices(); });

  /* ── PLAN CARD HOVER SHIMMER ──────── */
  document.querySelectorAll('.plan-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
      const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(201,169,110,.06) 0%, transparent 60%), var(--dark, #111)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  /* ── FAQ ACCORDION ─────────────────── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      // Open clicked if it was closed
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── SMOOTH SCROLL ─────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ── PRICE PULSE ON HOVER ─────────── */
  document.querySelectorAll('.plan-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const amount = card.querySelector('.amount');
      if (!amount) return;
      amount.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }],
        { duration: 320, easing: 'ease-out' }
      );
    });
  });

  /* ── COMPARE TABLE ROW HIGHLIGHT ──── */
  document.querySelectorAll('.compare-table tbody tr').forEach(row => {
    row.addEventListener('mouseenter', () => {
      row.querySelectorAll('td').forEach(td => {
        td.style.background = td.classList.contains('highlight-col')
          ? 'rgba(201,169,110,.12)'
          : 'rgba(255,255,255,.03)';
      });
    });
    row.addEventListener('mouseleave', () => {
      row.querySelectorAll('td').forEach(td => {
        td.style.background = td.classList.contains('highlight-col')
          ? 'rgba(201,169,110,.06)' : '';
      });
    });
  });

  /* ── PLAN BTN RIPPLE ──────────────── */
  document.querySelectorAll('.plan-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        width:10px; height:10px;
        background:rgba(255,255,255,.4);
        top:${e.clientY - rect.top - 5}px;
        left:${e.clientX - rect.left - 5}px;
        transform:scale(0); pointer-events:none;
        animation: ripple-out .5s ease-out forwards;
      `;
      if (!document.getElementById('ripple-style')) {
        const s = document.createElement('style');
        s.id = 'ripple-style';
        s.textContent = '@keyframes ripple-out{to{transform:scale(20);opacity:0}}';
        document.head.appendChild(s);
      }
      this.style.position = 'relative'; this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

});
