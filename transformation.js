/* ════════════════════════════════════════
   GYM BEAN — transformation.js
   Exact same navbar / cursor logic as home
════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  

  // ─── CUSTOM CURSOR (exact from home page) ────
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let fx = 0, fy = 0, tx = 0, ty = 0;

  document.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    if (cursor) {
      cursor.style.left = tx + 'px';
      cursor.style.top  = ty + 'px';
    }
  });

  (function animateCursor() {
    fx += (tx - fx) * 0.12;
    fy += (ty - fy) * 0.12;
    if (follower) {
      follower.style.left = fx + 'px';
      follower.style.top  = fy + 'px';
    }
    requestAnimationFrame(animateCursor);
  })();


  // ─── NAVBAR SCROLL (exact from home page) ────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
  });


  // ─── HAMBURGER MENU (exact from home page) ───
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('.nav-item').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }


  // ─── SCROLL REVEAL ────────────────────────
  const revObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal-fade, .reveal-card').forEach(el => revObs.observe(el));


  // ─── FILTER TABS ──────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.tf-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active btn
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'flex';
          // Re-trigger reveal animation
          card.classList.remove('visible');
          setTimeout(() => card.classList.add('visible'), 30);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  // ─── CARD HOVER SHIMMER ────────────────────
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
      const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(201,169,110,.05) 0%, transparent 65%), var(--dark, #111)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });


  // ─── STAT NUMBER COUNTER ON SCROLL ────────
  const statVals = document.querySelectorAll('.tf-stat-val');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const small = el.querySelector('small');
      const rawText = el.textContent.replace(small ? small.textContent : '', '').trim();
      const target  = parseFloat(rawText);
      if (isNaN(target)) return;

      const dur   = 1400;
      const start = performance.now();
      const unit  = small ? small.textContent : '';
      const isInt = Number.isInteger(target);

      (function tick(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / dur, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        const current  = eased * target;
        el.innerHTML   = (isInt ? Math.floor(current) : current.toFixed(1)) + `<small>${unit}</small>`;
        if (progress < 1) requestAnimationFrame(tick);
        else el.innerHTML = (isInt ? target : target.toFixed(1)) + `<small>${unit}</small>`;
      })(performance.now());

      countObs.unobserve(el);
    });
  }, { threshold: 0.6 });

  statVals.forEach(el => countObs.observe(el));


  // ─── SMOOTH ANCHOR SCROLL ─────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });


  // ─── CTA BUTTON RIPPLE ────────────────────
  document.querySelectorAll('.tf-cta-btn, .pq-btn, .btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect   = this.getBoundingClientRect();
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        width:8px; height:8px;
        background:rgba(255,255,255,.35);
        top:${e.clientY - rect.top - 4}px;
        left:${e.clientX - rect.left - 4}px;
        transform:scale(0); pointer-events:none;
        animation:ripple-tf .5s ease-out forwards;
      `;
      if (!document.getElementById('ripple-tf-style')) {
        const s = document.createElement('style');
        s.id = 'ripple-tf-style';
        s.textContent = '@keyframes ripple-tf{to{transform:scale(24);opacity:0}}';
        document.head.appendChild(s);
      }
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

});
