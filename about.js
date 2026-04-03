/* ════════════════════════════════════════
   GYM BEAN — about.js
════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ─────────────────────── */
  const cursor = document.getElementById('cursor');
  if (cursor) {
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';
    });
  }

  // ─── NAVBAR SCROLL ────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  /* ── HAMBURGER ─────────────────────────── */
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

  /* ── HERO TEXT ENTRANCE ────────────────── */
  // Small delay after load so fonts are painted
  setTimeout(() => {
    document.querySelectorAll('.reveal-item').forEach(el =>
      el.classList.add('loaded')
    );
  }, 200);

  /* ── INTERSECTION REVEAL ───────────────── */
  const ioConfig = { threshold: 0.12 };

  // Generic fade-up
  new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, ioConfig).observe.bind(
    new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, ioConfig)
  );

  // Unified observer for all reveal types
  const revealAll = (selector) => {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10 });
    document.querySelectorAll(selector).forEach(el => observer.observe(el));
  };

  revealAll('.reveal-fade');
  revealAll('.reveal-card');
  revealAll('.reveal-step');
  revealAll('.reveal-pill');

  /* ── PHOTO STRIP PARALLAX ──────────────── */
  const stripImgs = document.querySelectorAll('.strip-img img');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    stripImgs.forEach((img, i) => {
      const speed = 0.04 * (i % 2 === 0 ? 1 : -1);
      img.style.transform = `scale(1.08) translateY(${scrollY * speed}px)`;
    });
  });

  /* ── KNOW CARD ICON BOUNCE ─────────────── */
  document.querySelectorAll('.know-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.know-icon');
      if (!icon) return;
      icon.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.3) rotate(-8deg)' }, { transform: 'scale(1)' }],
        { duration: 380, easing: 'ease-out' }
      );
    });
  });

  /* ── STEP CARD HOVER GLOW ──────────────── */
  document.querySelectorAll('.step').forEach(step => {
    step.addEventListener('mouseenter', () => {
      const icon = step.querySelector('.step-icon');
      if (!icon) return;
      icon.animate(
        [{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'translateY(0)' }],
        { duration: 340, easing: 'ease-out' }
      );
    });
  });

  /* ── TRAIN CARD TILT ───────────────────── */
  document.querySelectorAll('.train-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect  = card.getBoundingClientRect();
      const cx    = rect.left + rect.width  / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) / (rect.width  / 2);
      const dy    = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `translateY(-6px) rotateX(${-dy * 3}deg) rotateY(${dx * 3}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ── SMOOTH SCROLL ─────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ── VALUE PILL HOVER LINE ─────────────── */
  document.querySelectorAll('.value-pill').forEach(pill => {
    pill.addEventListener('mouseenter', () => {
      pill.style.paddingLeft = '28px';
    });
    pill.addEventListener('mouseleave', () => {
      pill.style.paddingLeft = '22px';
    });
  });

  /* ── WELCOME STATS COUNT-UP ────────────── */
  const statsObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.w-stat strong').forEach(el => {
        const raw    = el.textContent.replace(/[^0-9]/g, '');
        const suffix = el.textContent.replace(/[0-9]/g, '');
        const target = parseInt(raw);
        if (isNaN(target)) return;
        const dur    = 1600;
        const start  = performance.now();
        (function tick(now) {
          const p    = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(ease * target) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        })(performance.now());
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.welcome-stats').forEach(el => statsObserver.observe(el));

});
