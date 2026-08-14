/**
 * Animations for Sonic Logistics
 * - Counter animation for stats
 * - Scroll animations for elements
 * - How It Works timeline parallax
 */
(function () {
  'use strict';

  function initAnimations() {
    // Counter animation
    function animateCounter(element, target, suffix = '') {
      const duration = 2000; // 2 seconds
      const startTime = performance.now();
      const start = 0;

      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (target - start) * easeOut);
        element.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      }

      requestAnimationFrame(update);
    }

    // Intersection Observer
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observed = new WeakSet();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !observed.has(entry.target)) {
          observed.add(entry.target);
          
          // Check for staggered animation on how-it-works steps
          if (entry.target.classList.contains('how-it-works-step')) {
            const step = parseInt(entry.target.dataset.step) || 0;
            const delay = (step - 1) * 150;
            setTimeout(() => {
              entry.target.classList.add('is-visible');
            }, delay);
          } else {
            entry.target.classList.add('is-visible');
          }

          // Check if it's a stat number
          const statValue = entry.target.querySelector('.hero-stat-value');
          if (statValue) {
            const target = parseInt(statValue.dataset.target);
            const suffix = statValue.dataset.suffix || '';
            animateCounter(statValue, target, suffix);
          } else if (entry.target.classList.contains('hero-stat-value')) {
            const target = parseInt(entry.target.dataset.target);
            const suffix = entry.target.dataset.suffix || '';
            animateCounter(entry.target, target, suffix);
          }
        }
      });
    }, observerOptions);

    // Observe all animate-on-scroll elements
    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    // Also observe hero stats specifically
    document.querySelectorAll('.hero-stat').forEach((el) => {
      observer.observe(el);
    });

    // How It Works timeline parallax
    const timeline = document.querySelector('.how-it-works-timeline');
    if (timeline) {
      function handleTimelineParallax() {
        const rect = timeline.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        if (rect.top < viewportHeight && rect.bottom > 0) {
          const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
          const parallaxAmount = progress * 50 - 25; // Move between -25px and +25px
          
          const mediaQueryTablet = window.matchMedia('(max-width: 1024px)');
          if (mediaQueryTablet.matches) {
            // Vertical parallax for tablet/mobile
            timeline.style.setProperty('--timeline-parallax-y', `${parallaxAmount * 0.3}px`);
          } else {
            // Horizontal parallax for desktop
            timeline.style.setProperty('--timeline-parallax-x', `${parallaxAmount * 0.3}px`);
          }
        }
      }

      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            handleTimelineParallax();
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });

      window.addEventListener('resize', handleTimelineParallax);
      handleTimelineParallax();
    }
  }

  // Wait for hero loader to complete before initializing animations
  window.addEventListener('heroLoaderComplete', initAnimations, {
    once: true,
  });
})();
