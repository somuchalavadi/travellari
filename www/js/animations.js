/* =============================================
   MEETNMOVE — Scroll Animations JS
   Intersection Observer for all entrance FX
   ============================================= */

(function () {
  'use strict';

  /* ── Universal Scroll Observer ── */
  const animClasses = [
    '.anim-fade-up',
    '.anim-fade-left',
    '.anim-fade-right',
    '.anim-scale-in',
    '.anim-badge',
    '.anim-bounce',
    '.how-step',
    '.timeline-stop',
    '.leaderboard-row',
    '.team-card',
    '.safety-item',
  ];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll(animClasses.join(', ')).forEach(el => {
    observer.observe(el);
  });

  /* ── Stagger Children on Parent Visible ── */
  const staggerObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const children = entry.target.querySelectorAll(
          '.anim-fade-up, .anim-scale-in, .anim-bounce, .anim-badge'
        );
        children.forEach((child, i) => {
          setTimeout(() => child.classList.add('animated'), i * 100);
        });
        staggerObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.stagger').forEach(el => staggerObs.observe(el));

  /* ── Activity Section Bounce on Viewport ── */
  const bounceObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        bounceObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.activity-card').forEach(card => bounceObs.observe(card));

  /* ── Timeline Steps ── */
  const timelineObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        timelineObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.timeline-stop, .how-step').forEach(el => timelineObs.observe(el));

  /* ── Badge Pop ── */
  const badgeObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        badgeObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.anim-badge').forEach(el => badgeObs.observe(el));

})();
