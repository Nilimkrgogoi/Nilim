/* ==========================================================================
   ANIMATIONS SCRIPT — js/animations.js
   Subtle, purposeful motion respecting prefers-reduced-motion:
   1. IntersectionObserver scroll reveals for sections and editorial entries
   2. Project image curtain reveals
   3. Pointer-responsive geometric wireframe tilt in the Hero section
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * 1. Scroll & Image Curtain Reveals
   * Only activates progressive-hide CSS class (.has-reveal-js) when
   * IntersectionObserver is supported and user does not prefer reduced motion.
   */
  const revealNodes = document.querySelectorAll('[data-reveal], [data-reveal-image]');

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealNodes.length) {
    document.documentElement.classList.add('has-reveal-js');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px 120px 0px',
      }
    );

    revealNodes.forEach((node) => {
      // Immediately reveal elements inside or just below the initial viewport
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        node.classList.add('is-visible');
      } else {
        observer.observe(node);
      }
    });
  } else {
    // Ensure all content is immediately visible if reduced motion is enabled
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  /**
   * 2. Hero Geometric Wireframe Micro-Interaction
   * Applies a restrained rotation/translation to the central diamond core
   * as the pointer moves inside the hero artwork container.
   */
  const wireframeSvg = document.getElementById('hero-wireframe');
  const wireframeCore = document.getElementById('wireframe-core');

  if (wireframeSvg && wireframeCore && !prefersReducedMotion) {
    const artworkPanel = wireframeSvg.closest('.hero__artwork');

    if (artworkPanel) {
      artworkPanel.addEventListener('pointermove', (event) => {
        const rect = artworkPanel.getBoundingClientRect();
        // Normalize pointer position to range [-1, 1]
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

        const rotateDeg = (nx * 14).toFixed(2);
        const shiftX = (nx * 6).toFixed(2);
        const shiftY = (ny * 6).toFixed(2);

        wireframeCore.style.transform = `translate(${shiftX}px, ${shiftY}px) rotate(${rotateDeg}deg)`;
      });

      artworkPanel.addEventListener('pointerleave', () => {
        wireframeCore.style.transform = 'translate(0px, 0px) rotate(0deg)';
      });
    }
  }
})();
