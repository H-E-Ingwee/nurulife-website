/* ═══════════════════════════════════════════════════════════════
   NURULIFE PRODUCTIONS — MAIN JAVASCRIPT
═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── LOADING SCREEN ──────────────────────────────────────────
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 2000);
    document.body.style.overflow = 'hidden';
  }

  // ── CUSTOM CURSOR ────────────────────────────────────────────
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  if (cursor && follower) {
    let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;
    document.addEventListener('mousemove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });
    function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();
    document.querySelectorAll('a, button, .card, .card-dark, .wwd-card, .prod-card, .team-card').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); follower.classList.add('hover'); });
      el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); follower.classList.remove('hover'); });
    });
  }

  // ── SCROLL PROGRESS BAR ──────────────────────────────────────
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollTop / docHeight;
      progressBar.style.transform = `scaleX(${progress})`;
    });
  }

  // ── NAVIGATION ───────────────────────────────────────────────
  const nav = document.querySelector('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // ── ACTIVE NAV LINK ──────────────────────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── MOBILE MENU ──────────────────────────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-menu-close');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
    if (mobileClose) {
      mobileClose.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ── ANNOUNCEMENT BAR ─────────────────────────────────────────
  const announceClose = document.querySelector('.announce-close');
  const announceBar = document.querySelector('.announce-bar');
  if (announceClose && announceBar) {
    announceClose.addEventListener('click', () => {
      announceBar.style.height = announceBar.offsetHeight + 'px';
      announceBar.style.overflow = 'hidden';
      announceBar.style.transition = 'height 0.3s, opacity 0.3s';
      setTimeout(() => { announceBar.style.height = '0'; announceBar.style.opacity = '0'; }, 10);
      setTimeout(() => { announceBar.remove(); }, 310);
    });
  }

  // ── SCROLL ANIMATIONS ────────────────────────────────────────
  const animatedEls = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .fade-in, .scale-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  animatedEls.forEach(el => observer.observe(el));

  // ── COUNTER ANIMATION ────────────────────────────────────────
  function animateCounter(el, target, suffix = '') {
    let start = 0;
    const duration = 2000;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, suffix);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter-num').forEach(el => counterObserver.observe(el));

  // ── BACK TO TOP ──────────────────────────────────────────────
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── PARTICLES ────────────────────────────────────────────────
  const particleContainer = document.querySelector('.particles');
  if (particleContainer) {
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 4 + 2;
      p.style.cssText = `
        width:${size}px; height:${size}px;
        left:${Math.random() * 100}%;
        animation-duration:${Math.random() * 15 + 10}s;
        animation-delay:${Math.random() * 10}s;
        opacity:${Math.random() * 0.5 + 0.1};
        background:${Math.random() > 0.5 ? 'var(--orange)' : 'var(--maroon)'};
      `;
      particleContainer.appendChild(p);
    }
  }

  // ── TYPEWRITER ───────────────────────────────────────────────
  const typewriterEl = document.querySelector('.typewriter-text');
  if (typewriterEl) {
    const texts = typewriterEl.dataset.texts ? JSON.parse(typewriterEl.dataset.texts) : [typewriterEl.textContent];
    let textIndex = 0, charIndex = 0, isDeleting = false;
    typewriterEl.textContent = '';
    function type() {
      const current = texts[textIndex];
      if (isDeleting) {
        typewriterEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typewriterEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }
      let delay = isDeleting ? 60 : 100;
      if (!isDeleting && charIndex === current.length) { delay = 2000; isDeleting = true; }
      else if (isDeleting && charIndex === 0) { isDeleting = false; textIndex = (textIndex + 1) % texts.length; delay = 400; }
      setTimeout(type, delay);
    }
    setTimeout(type, 1000);
  }

  // ── CARD TILT ────────────────────────────────────────────────
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotX = (-y / rect.height) * 10;
      const rotY = (x / rect.width) * 10;
      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });

  // ── ACCORDION ────────────────────────────────────────────────
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── MODAL ────────────────────────────────────────────────────
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modalId = trigger.dataset.modal;
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.add('open');
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-overlay').classList.remove('open');
    });
  });

  // ── TESTIMONIAL SLIDER ───────────────────────────────────────
  const sliders = document.querySelectorAll('.testimonial-slider');
  sliders.forEach(slider => {
    const track = slider.querySelector('.testimonial-track');
    const dots = slider.querySelectorAll('.slider-dot');
    if (!track) return;
    let current = 0;
    const slides = track.querySelectorAll('.testimonial-slide');
    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    setInterval(() => goTo(current + 1), 5000);
    if (dots[0]) dots[0].classList.add('active');
  });

  // ── COUNTDOWN TIMER ──────────────────────────────────────────
  const countdownEl = document.getElementById('fellowship-countdown');
  if (countdownEl) {
    const target = new Date('2026-08-01T00:00:00');
    function updateCountdown() {
      const now = new Date();
      const diff = target - now;
      if (diff <= 0) { countdownEl.innerHTML = '<span style="color:var(--orange);font-size:24px;font-weight:700;">Applications Now Open!</span>'; return; }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      countdownEl.innerHTML = `
        <div class="countdown">
          <div class="countdown-item"><span class="countdown-num">${String(days).padStart(2,'0')}</span><span class="countdown-label">Days</span></div>
          <span class="countdown-sep">:</span>
          <div class="countdown-item"><span class="countdown-num">${String(hours).padStart(2,'0')}</span><span class="countdown-label">Hours</span></div>
          <span class="countdown-sep">:</span>
          <div class="countdown-item"><span class="countdown-num">${String(mins).padStart(2,'0')}</span><span class="countdown-label">Mins</span></div>
          <span class="countdown-sep">:</span>
          <div class="countdown-item"><span class="countdown-num">${String(secs).padStart(2,'0')}</span><span class="countdown-label">Secs</span></div>
        </div>`;
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ── MULTI-STEP FORM ──────────────────────────────────────────
  const stepForm = document.querySelector('.step-form');
  if (stepForm) {
    let currentStep = 0;
    const steps = stepForm.querySelectorAll('.step-content');
    const indicators = stepForm.querySelectorAll('.step-indicator');
    function showStep(index) {
      steps.forEach((s, i) => {
        s.classList.toggle('active', i === index);
      });
      indicators.forEach((ind, i) => {
        ind.classList.toggle('active', i === index);
        ind.classList.toggle('done', i < index);
      });
      currentStep = index;
    }
    stepForm.querySelectorAll('.step-next').forEach(btn => {
      btn.addEventListener('click', () => { if (currentStep < steps.length - 1) showStep(currentStep + 1); });
    });
    stepForm.querySelectorAll('.step-prev').forEach(btn => {
      btn.addEventListener('click', () => { if (currentStep > 0) showStep(currentStep - 1); });
    });
    showStep(0);
  }

  // ── NEWSLETTER FORM ──────────────────────────────────────────
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = newsletterForm.querySelector('button');
      const input = newsletterForm.querySelector('input');
      if (!input.value) return;
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#2E7D32';
      input.value = '';
      setTimeout(() => { btn.textContent = 'Subscribe'; btn.style.background = ''; }, 3000);
    });
  }

  // ── CONTACT FORM ─────────────────────────────────────────────
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('.form-submit');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Message Sent! We\'ll be in touch.';
        btn.style.background = '#2E7D32';
        contactForm.reset();
        setTimeout(() => { btn.textContent = 'Send Message ✦'; btn.style.background = ''; btn.disabled = false; }, 4000);
      }, 1500);
    });
  }

  // ── PARALLAX ─────────────────────────────────────────────────
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    document.querySelectorAll('[data-parallax]').forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      el.style.transform = `translateY(${scrollY * speed}px)`;
    });
  });

  // ── SMOOTH ANCHOR SCROLL ─────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});