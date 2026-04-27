/* =============================================
   MEETNMOVE — Trip Filter JS
   Filter by category and difficulty
   ============================================= */

(function () {
  'use strict';

  function initTripFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const tripCards  = document.querySelectorAll('.batch-card-wrap');

    if (!filterBtns.length || !tripCards.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        tripCards.forEach(card => {
          const category   = card.dataset.category;
          const difficulty = card.dataset.difficulty;

          let show = filter === 'all'
            || filter === category
            || filter === difficulty;

          if (show) {
            card.style.display = '';
            // Re-trigger entrance animation
            const inner = card.querySelector('.batch-card');
            if (inner) {
              inner.style.opacity = '0';
              inner.style.transform = 'translateY(20px)';
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  inner.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                  inner.style.opacity = '1';
                  inner.style.transform = 'translateY(0)';
                });
              });
            }
          } else {
            card.style.display = 'none';
          }
        });

        // Show empty state if none match
        const visible = [...tripCards].filter(c => c.style.display !== 'none');
        const emptyState = document.getElementById('trips-empty');
        if (emptyState) {
          emptyState.style.display = visible.length === 0 ? 'block' : 'none';
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTripFilter);
  } else {
    initTripFilter();
  }

})();
