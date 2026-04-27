/* =============================================
   MEETNMOVE — Main JS
   Nav · Page Transitions · WhatsApp · Razorpay
   ============================================= */

(function () {
  'use strict';

  /* ── Nav Scroll Effect ── */
  const nav = document.getElementById('main-nav');
  if (nav) {
    const updateNav = () => {
      if (window.scrollY > 60) {
        nav.classList.add('nav--scrolled');
        nav.classList.remove('nav--transparent');
      } else {
        nav.classList.remove('nav--scrolled');
        nav.classList.add('nav--transparent');
      }
    };
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  /* ── Mobile Hamburger ── */
  const burger = document.getElementById('nav-burger');
  const mobileMenu = document.getElementById('nav-mobile');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* ── Active Nav Link ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('nav__link--active');
    }
  });

  /* ── Page Transition ── */
  const overlay = document.getElementById('page-transition');
  if (overlay) {
    // Reveal on load
    overlay.classList.add('leaving');
    setTimeout(() => overlay.style.display = 'none', 600);

    // Navigate with curtain
    document.querySelectorAll('a').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;
      link.addEventListener('click', e => {
        e.preventDefault();
        overlay.style.display = 'block';
        overlay.classList.remove('leaving');
        overlay.classList.add('entering');
        setTimeout(() => window.location.href = href, 500);
      });
    });
  }

  /* ── FAQ Accordion ── */
  document.querySelectorAll('.faq-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const body = item.querySelector('.faq-body');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-body')?.classList.remove('open');
      });

      if (!isOpen) {
        item.classList.add('open');
        body?.classList.add('open');
      }
    });
  });

  /* ── Smooth Scroll for hash links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Animated Number Counters ── */
  function animateCounter(el, target, duration = 1800, suffix = '') {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target.toLocaleString() + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(start).toLocaleString() + suffix;
      }
    }, 16);
  }

  // Trigger counters when in view
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.done) {
          entry.target.dataset.done = 'true';
          const target = parseInt(entry.target.dataset.counter, 10);
          const suffix = entry.target.dataset.suffix || '';
          animateCounter(entry.target, target, 1800, suffix);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(c => obs.observe(c));
  }

  /* ── Razorpay Stub ── */
  window.openRazorpay = function ({ tripName, amount, onSuccess }) {
    // Replace with your actual Razorpay key
    const options = {
      key: 'rzp_test_REPLACE_WITH_YOUR_KEY',
      amount: amount * 100, // in paise
      currency: 'INR',
      name: 'Travellari',
      description: tripName,
      image: 'assets/logo.png',
      handler: function (response) {
        onSuccess && onSuccess(response);
        showToast('🎉 Booking confirmed! Check WhatsApp for batch details.', 'success');
      },
      prefill: { email: '', contact: '' },
      theme: { color: '#f4622a' },
      modal: {
        ondismiss: function () { showToast('Booking cancelled.', 'info'); }
      }
    };

    // Check if Razorpay SDK is loaded
    if (typeof Razorpay !== 'undefined') {
      const rzp = new Razorpay(options);
      rzp.open();
    } else {
      // Demo mode: simulate booking
      showToast(`🎉 Demo: Booking for ${tripName} at ₹${amount.toLocaleString()} confirmed!`, 'success');
    }
  };

  /* ── Toast Notification ── */
  window.showToast = function (message, type = 'info') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed; bottom: 90px; right: 24px;
      background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#1c1c1c'};
      color: white; padding: 14px 20px; border-radius: 12px;
      font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 14px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3); z-index: 9999;
      animation: fade-up 0.4s ease both; max-width: 320px; line-height: 1.4;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  };

  /* ── Parallax Footer Mountain ── */
  const mountain = document.querySelector('.footer__mountain');
  if (mountain) {
    window.addEventListener('scroll', () => {
      const rect = mountain.closest('.footer').getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
      mountain.style.transform = `translateY(${progress * -30}px)`;
    }, { passive: true });
  }

  /* ── Waitlist Button Handler ── */
  document.querySelectorAll('.btn-waitlist').forEach(btn => {
    btn.addEventListener('click', () => {
      const trip = btn.dataset.trip || 'this trip';
      showToast(`Added to waitlist for ${trip}. We'll WhatsApp you if a slot opens!`, 'info');
    });
  });

})();
