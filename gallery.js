/* ════════════════════════════════════════
   GYM BEAN — gallery.js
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
  }, { threshold: 0.07 });

  document.querySelectorAll('.reveal-fade, .reveal-gal').forEach(el => revObs.observe(el));

  /* ── FILTER TABS ───────────────────── */
  const ftabs = document.querySelectorAll('.ftab');
  const items = document.querySelectorAll('.gal-item');

  ftabs.forEach(tab => {
    tab.addEventListener('click', () => {
      ftabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      items.forEach((item, idx) => {
        const match = filter === 'all' || item.dataset.filter === filter;

        if (match) {
          item.classList.remove('hidden');
          // Re-trigger reveal animation with stagger
          item.classList.remove('visible');
          item.style.setProperty('--gi', idx % 9);
          setTimeout(() => {
            item.classList.add('visible');
          }, 50 + (idx % 9) * 55);
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ── LIGHTBOX ──────────────────────── */
  const lb          = document.getElementById('lightbox');
  const lbBackdrop  = document.getElementById('lb-backdrop');
  const lbImg       = document.getElementById('lb-img');
  const lbTag       = document.getElementById('lb-tag');
  const lbTitle     = document.getElementById('lb-title');
  const lbDesc      = document.getElementById('lb-desc');
  const lbCounter   = document.getElementById('lb-counter');
  const lbClose     = document.getElementById('lb-close');
  const lbPrev      = document.getElementById('lb-prev');
  const lbNext      = document.getElementById('lb-next');

  let activeItems = [];  // currently visible items
  let currentIdx  = 0;

  function getActiveItems() {
    return [...document.querySelectorAll('.gal-item:not(.hidden)')];
  }

  function openLightbox(item) {
    activeItems = getActiveItems();
    currentIdx  = activeItems.indexOf(item);
    renderLightbox(currentIdx);
    lb.classList.add('active');
    lbBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lb.classList.remove('active');
    lbBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  function renderLightbox(idx) {
    const item  = activeItems[idx];
    if (!item) return;

    const img   = item.querySelector('img');
    const tag   = item.querySelector('.cap-tag');
    const title = item.querySelector('h3');
    const desc  = item.dataset.desc;

    // Fade-swap image
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src     = img.src;
      lbImg.alt     = img.alt;
      lbImg.style.transition = 'opacity .35s ease';
      lbImg.style.opacity = '1';
    }, 180);

    lbTag.textContent   = tag   ? tag.textContent   : '';
    lbTitle.textContent = title ? title.textContent : '';
    lbDesc.textContent  = desc  || '';
    lbCounter.textContent = `Photo ${idx + 1} of ${activeItems.length}`;
    currentIdx = idx;
  }

  // Click on gallery item → open lightbox
  items.forEach(item => {
    item.addEventListener('click', () => {
      if (!item.classList.contains('hidden')) openLightbox(item);
    });
  });

  // Nav
  lbPrev.addEventListener('click', e => {
    e.stopPropagation();
    const prev = (currentIdx - 1 + activeItems.length) % activeItems.length;
    renderLightbox(prev);
  });
  lbNext.addEventListener('click', e => {
    e.stopPropagation();
    const next = (currentIdx + 1) % activeItems.length;
    renderLightbox(next);
  });

  // Close
  lbClose.addEventListener('click',    closeLightbox);
  lbBackdrop.addEventListener('click', closeLightbox);

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('active')) return;
    if (e.key === 'ArrowRight') lbNext.click();
    if (e.key === 'ArrowLeft')  lbPrev.click();
    if (e.key === 'Escape')     closeLightbox();
  });

  // Touch swipe support on lightbox
  let touchStartX = 0;
  lb.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) lbNext.click(); else lbPrev.click();
  });

  /* ── IMAGE HOVER PARALLAX ──────────── */
  items.forEach(item => {
    item.addEventListener('mousemove', e => {
      const rect = item.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2);
      const dy = (e.clientY - rect.top  - rect.height / 2) / (rect.height / 2);
      const img = item.querySelector('img');
      if (img) img.style.transform = `scale(1.08) translate(${dx * 6}px, ${dy * 4}px)`;
    });
    item.addEventListener('mouseleave', () => {
      const img = item.querySelector('img');
      if (img) img.style.transform = '';
    });
  });

  /* ── CURSOR ENLARGES ON GALLERY ITEMS ── */
  items.forEach(item => {
    item.addEventListener('mouseenter', () => {
      if (cursor)   { cursor.style.width = '18px'; cursor.style.height = '18px'; cursor.style.background = 'var(--gold)'; }
      if (follower) { follower.style.width = '64px'; follower.style.height = '64px'; follower.style.borderColor = 'var(--gold)'; }
    });
    item.addEventListener('mouseleave', () => {
      if (cursor)   { cursor.style.width = ''; cursor.style.height = ''; cursor.style.background = ''; }
      if (follower) { follower.style.width = ''; follower.style.height = ''; follower.style.borderColor = ''; }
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

});
