/* ════════════════════════════════════════════
   GYM BEAN — contact.js
   Navbar (exact from home) + EmailJS form send
════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  


  // ─── CUSTOM CURSOR — exact from home page ─
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let fx = 0, fy = 0, tx = 0, ty = 0;

  document.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    if (cursor) { cursor.style.left = tx + 'px'; cursor.style.top = ty + 'px'; }
  });
  (function animateCursor() {
    fx += (tx - fx) * 0.12; fy += (ty - fy) * 0.12;
    if (follower) { follower.style.left = fx + 'px'; follower.style.top = fy + 'px'; }
    requestAnimationFrame(animateCursor);
  })();


  // ─── NAVBAR SCROLL — exact from home page ─
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
  });


  // ─── HAMBURGER — exact from home page ─────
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
  }, { threshold: 0.06 });
  document.querySelectorAll('.reveal-fade').forEach(el => revObs.observe(el));


  // ─── SMOOTH SCROLL ────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });


  // ─── INPUT FOCUS LABEL ANIMATION ──────────
  document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(el => {
    el.addEventListener('focus', () => el.classList.add('focused'));
    el.addEventListener('blur',  () => el.classList.remove('focused'));
    // Remove invalid on input
    el.addEventListener('input', () => {
      el.classList.remove('invalid');
      const errId = 'err-' + el.id;
      const errEl = document.getElementById(errId);
      if (errEl) errEl.classList.remove('show');
    });
  });


  // ─── EMAILJS INITIALISE ───────────────────
  // ⚠ SETUP INSTRUCTIONS (one-time, free):
  // 1. Go to https://www.emailjs.com and create a free account
  // 2. Add a new Email Service → connect your Gmail (kaneshkhaoffl@gmail.com) → copy the Service ID
  // 3. Create an Email Template → use the variables below → copy the Template ID
  // 4. Go to Account → copy your Public Key
  // 5. Replace the three placeholder strings below with your real IDs

  const EMAILJS_PUBLIC_KEY  = '8SOOZtgxZPmaOU4sH';    // ← replace
  const EMAILJS_SERVICE_ID  = 'service_k9nwtq9';    // ← replace
  const EMAILJS_TEMPLATE_ID = 'template_zw0fqym';   // ← replace

  // EmailJS template variables used:
  // {{from_name}}    — full name of the enquirer
  // {{from_email}}   — their email
  // {{phone}}        — their phone number
  // {{age}}          — age (optional)
  // {{gender}}       — gender (optional)
  // {{goal}}         — fitness goal
  // {{plan}}         — plan interest
  // {{message}}      — free-text message
  // {{source}}       — how they heard
  // {{free_trial}}   — Yes / No
  // {{to_email}}     — kaneshkhaoffl@gmail.com (set in template or service)

  emailjs.init('8SOOZtgxZPmaOU4sH');


  // ─── FORM VALIDATION ──────────────────────
  function validateForm() {
    let valid = true;

    const required = [
      { id: 'fname',  errId: 'err-fname' },
      { id: 'lname',  errId: 'err-lname' },
      { id: 'email',  errId: 'err-email' },
      { id: 'phone',  errId: 'err-phone' },
      { id: 'goal',   errId: 'err-goal'  },
    ];

    required.forEach(({ id, errId }) => {
      const el  = document.getElementById(id);
      const err = document.getElementById(errId);
      if (!el) return;

      const isEmpty = !el.value.trim();
      const isEmailInvalid = id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());

      if (isEmpty || isEmailInvalid) {
        el.classList.add('invalid');
        if (err) err.classList.add('show');
        valid = false;
      } else {
        el.classList.remove('invalid');
        if (err) err.classList.remove('show');
      }
    });

    return valid;
  }


  // ─── FORM SUBMIT ──────────────────────────
  const form        = document.getElementById('contact-form');
  const submitBtn   = document.getElementById('submit-btn');
  const successBox  = document.getElementById('form-success');
  const errorMsgBox = document.getElementById('form-error-msg');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm()) return;

      // Gather source (radio)
      const sourceRadio = form.querySelector('input[name="source"]:checked');
      const freeTrial   = form.querySelector('#free-trial');

      const templateParams = {
        from_name  : `${form.fname.value.trim()} ${form.lname.value.trim()}`,
        from_email : form.email.value.trim(),
        phone      : form.phone.value.trim(),
        age        : form.age.value.trim()    || 'Not provided',
        gender     : form.gender.value        || 'Not provided',
        goal       : form.goal.value          || 'Not provided',
        plan       : form.plan.value          || 'Not selected',
        message    : form.message.value.trim() || 'No message',
        source     : sourceRadio ? sourceRadio.value : 'Not specified',
        free_trial : freeTrial && freeTrial.checked ? 'Yes' : 'No',
        to_email   : 'kaneshkhaoffl@gmail.com',
      };

      // Loading state
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;
      errorMsgBox.classList.remove('show');

      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);

        // Show success
        form.style.display     = 'none';
        successBox.classList.add('show');
        window.scrollTo({ top: document.getElementById('contact').offsetTop - 80, behavior: 'smooth' });

      } catch (err) {
        console.error('EmailJS error:', err);
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        errorMsgBox.classList.add('show');
      }
    });
  }


  // ─── INPUT RIPPLE ON FOCUS ────────────────
  document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(el => {
    el.addEventListener('focus', function() {
      this.parentElement.querySelector('label') &&
        (this.parentElement.querySelector('label').style.color = 'var(--gold)');
    });
    el.addEventListener('blur', function() {
      this.parentElement.querySelector('label') &&
        (this.parentElement.querySelector('label').style.color = '');
    });
  });


  // ─── SUBMIT BTN RIPPLE ────────────────────
  if (submitBtn) {
    submitBtn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect   = this.getBoundingClientRect();
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        width:8px; height:8px;
        background:rgba(0,0,0,.2);
        top:${e.clientY - rect.top - 4}px;
        left:${e.clientX - rect.left - 4}px;
        transform:scale(0); pointer-events:none;
        animation:ripple-ct .5s ease-out forwards;
      `;
      if (!document.getElementById('ripple-ct-style')) {
        const s = document.createElement('style');
        s.id = 'ripple-ct-style';
        s.textContent = '@keyframes ripple-ct{to{transform:scale(24);opacity:0}}';
        document.head.appendChild(s);
      }
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  }

});
