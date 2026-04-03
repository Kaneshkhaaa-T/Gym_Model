/* ───────────────────────────────────────────
   IRON TEMPLE — script.js
─────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  // ─── LOADER ───────────────────────────────
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 2000);


  // ─── CUSTOM CURSOR ────────────────────────
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let fx = 0, fy = 0, tx = 0, ty = 0;

  document.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    cursor.style.left = tx + 'px';
    cursor.style.top  = ty + 'px';
  });

  (function animateCursor() {
    fx += (tx - fx) * 0.12;
    fy += (ty - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animateCursor);
  })();


  // ─── NAVBAR SCROLL ────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });


  // ─── HAMBURGER MENU ───────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  // ─── ACTIVE NAV ON SCROLL ─────────────────
  const sections = document.querySelectorAll('section[id], div[id]');
  const navItems = document.querySelectorAll('.nav-item');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(item => {
          item.classList.toggle(
            'active',
            item.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(sec => navObserver.observe(sec));


  // ─── HERO SLIDER ──────────────────────────
  const heroImgs = document.querySelectorAll('.hero-img');
  const dots     = document.querySelectorAll('.dot');
  let current    = 0;
  let heroTimer  = null;

  function goToSlide(idx) {
    heroImgs[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + heroImgs.length) % heroImgs.length;
    heroImgs[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startHeroAuto() {
    heroTimer = setInterval(() => goToSlide(current + 1), 5000);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(heroTimer);
      goToSlide(i);
      startHeroAuto();
    });
  });

  startHeroAuto();


  // ─── REVEAL ON SCROLL ─────────────────────
  const revealSections = document.querySelectorAll('.reveal-section');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealSections.forEach(sec => revealObserver.observe(sec));


  // ─── STAGGERED REVEAL FOR CARDS ───────────
  const featureCards = document.querySelectorAll('.feature-card');
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
        }, parseInt(delay));
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  featureCards.forEach(card => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'opacity .7s ease, transform .7s ease';
    cardObserver.observe(card);
  });


  // ─── ANIMATED STATS COUNTER ───────────────
  const statNums = document.querySelectorAll('.stat-number');

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.count);
        const delay  = parseInt(el.closest('.stat-item').dataset.delay || 0);
        const dur    = 1800;
        const start  = performance.now();

        setTimeout(() => {
          (function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / dur, 1);
            const eased    = 1 - Math.pow(1 - progress, 4);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target;
          })(performance.now());
        }, delay);

        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => countObserver.observe(el));


  // ─── REVIEWS CAROUSEL (mobile) ────────────
  const track   = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('rev-prev');
  const nextBtn = document.getElementById('rev-next');

  let revPage = 0;
  const cards   = track.querySelectorAll('.review-card');
  const perPage = window.innerWidth < 768 ? 1 : 3;
  const total   = Math.ceil(cards.length / perPage);

  function getPerPage() { return window.innerWidth < 768 ? 1 : 3; }

  function updateCarousel() {
    const pp = getPerPage();
    const offset = revPage * (100 / pp);
    cards.forEach((card, i) => {
      card.style.display = (i >= revPage * pp && i < (revPage + 1) * pp) ? 'flex' : 'none';
    });
  }

  // Simpler: just hide/show per page on mobile
  function initCarousel() {
    if (window.innerWidth < 900) {
      cards.forEach((card, i) => {
        card.style.display = i === revPage ? 'flex' : 'none';
      });
      prevBtn.style.display = 'flex';
      nextBtn.style.display = 'flex';
    } else {
      cards.forEach(card => card.style.display = 'flex');
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
    }
  }

  prevBtn.addEventListener('click', () => {
    revPage = (revPage - 1 + cards.length) % cards.length;
    initCarousel();
  });
  nextBtn.addEventListener('click', () => {
    revPage = (revPage + 1) % cards.length;
    initCarousel();
  });

  initCarousel();
  window.addEventListener('resize', initCarousel);


  // ─── SMOOTH ANCHOR SCROLL ─────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });


  // ─── PARALLAX HERO BG ─────────────────────
  const heroSection = document.querySelector('.hero');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      const activeImg = document.querySelector('.hero-img.active');
      if (activeImg) {
        activeImg.style.transform = `scale(1) translateY(${scrollY * 0.3}px)`;
      }
    }
  });

});
