/* ════════════════════════════════════════
   GYM BEAN — services.js
════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ───────────────────── */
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

  /* ── NAVBAR ──────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  /* ── HAMBURGER ───────────────────────── */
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

  /* ── REVEAL ON SCROLL ────────────────── */
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.09 });

  document.querySelectorAll('.reveal-fade, .reveal-card').forEach(el =>
    revealObserver.observe(el)
  );

  /* ── EQUIPMENT FILTER TABS ───────────── */
  const tabs      = document.querySelectorAll('.etab');
  const equipCards= document.querySelectorAll('.equip-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // toggle active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const cat = tab.dataset.cat;

      equipCards.forEach((card, i) => {
        const match = cat === 'all' || card.dataset.cat === cat;
        if (match) {
          card.style.display = '';
          // Re-trigger reveal animation
          card.classList.remove('visible');
          card.style.setProperty('--i', i % 3);
          setTimeout(() => card.classList.add('visible'), 60 + (i % 3) * 80);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  

  /* ── TRAINER CARD TILT ──────────────── */
  document.querySelectorAll('.trainer-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
      const dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
      card.style.transform = `translateY(-6px) rotateX(${-dy*3}deg) rotateY(${dx*3}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* ── PARKING CARD ICON PULSE ─────────── */
  document.querySelectorAll('.parking-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const svg = card.querySelector('svg');
      if (!svg) return;
      svg.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }],
        { duration: 400, easing: 'ease-out' }
      );
    });
  });

  /* ── HOURS CARD NUMBER PULSE ─────────── */
  document.querySelectorAll('.hours-time').forEach(el => {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.style.opacity = '0';
          el.style.transform = 'translateY(10px)';
          setTimeout(() => {
            el.style.transition = 'opacity .6s ease, transform .6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, 150);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(el);
  });

  /* ── SMOOTH SCROLL ───────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ── EQUIP SPECS TAG HOVER ───────────── */
  document.querySelectorAll('.equip-specs span').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
      tag.style.background = 'rgba(201,169,110,.2)';
    });
    tag.addEventListener('mouseleave', () => {
      tag.style.background = '';
    });
  });

  /* ── AMENITY ICON BOUNCE ─────────────── */
  document.querySelectorAll('.amenity').forEach(a => {
    a.addEventListener('mouseenter', () => {
      const icon = a.querySelector('span');
      if (!icon) return;
      icon.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.3) rotate(-8deg)' }, { transform: 'scale(1)' }],
        { duration: 360, easing: 'ease-out' }
      );
    });
  });

});
