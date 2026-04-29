/* =============================================
   MEETNMOVE — Slot Counter JS
   Animated live slot ticker with progress bar
   ============================================= */

(function () {
  'use strict';

  /**
   * Create and mount a slot counter
   * @param {HTMLElement} container - The .slot-counter element
   * @param {number} total - Total slots (usually 10)
   * @param {number} filled - Slots already filled
   */
  function mountSlotCounter(container, total, filled) {
    const numEl   = container.querySelector('.slot-counter__num');
    const barFill = container.querySelector('.slot-counter__fill');
    const textEl  = container.querySelector('.slot-counter__text');

    if (!numEl || !barFill) return;

    const remaining = total - filled;
    const pct = (filled / total) * 100;

    // Set urgency class
    barFill.classList.remove('slot-counter__fill--warn', 'slot-counter__fill--urgent', 'slot-counter__fill--full');
    if (filled >= total) {
      barFill.classList.add('slot-counter__fill--full');
    } else if (remaining <= 2) {
      barFill.classList.add('slot-counter__fill--urgent');
    } else if (remaining <= 4) {
      barFill.classList.add('slot-counter__fill--warn');
    }

    // Animate bar fill
    setTimeout(() => {
      barFill.style.width = pct + '%';
    }, 200);

    // Animate number counting down from total → remaining
    let current = total;
    const target = remaining;
    const duration = 1200;
    const steps = 20;
    const stepTime = duration / steps;
    const stepSize = (current - target) / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      current = Math.max(target, Math.round(current - stepSize));
      numEl.textContent = current;

      if (step >= steps || current <= target) {
        clearInterval(timer);
        numEl.textContent = target;
      }
    }, stepTime);

    // Update label
    if (textEl) {
      if (filled >= total) {
        textEl.textContent = 'Batch Full!';
        numEl.textContent = '0';
        numEl.style.color = '#ef4444';
      } else if (remaining <= 2) {
        textEl.textContent = 'Almost gone!';
      } else {
        textEl.textContent = `${filled}/${total} slots filled`;
      }
    }
  }

  /**
   * Initialize all slot counters on the page
   */
  function initSlotCounters() {
    const counters = document.querySelectorAll('.slot-counter');
    if (!counters.length) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.init) {
          entry.target.dataset.init = 'true';
          const total  = parseInt(entry.target.dataset.total, 10) || 10;
          const filled = parseInt(entry.target.dataset.filled, 10) || 0;
          mountSlotCounter(entry.target, total, filled);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(c => obs.observe(c));
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSlotCounters);
  } else {
    initSlotCounters();
  }

  // Expose for dynamic use
  window.MNM = window.MNM || {};
  window.MNM.mountSlotCounter = mountSlotCounter;
  window.MNM.initSlotCounters = initSlotCounters;

})();
