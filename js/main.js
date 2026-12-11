/* ==========================================================================
   MAIN SCRIPT — js/main.js
   Core site interactions:
   1. Accessible mobile navigation drawer
   2. Copy-to-clipboard email button with feedback
   3. Project archive category filtering (projects.html)
   4. Dynamic copyright year in footer
   ========================================================================== */

(function () {
  'use strict';

  /**
   * 1. Mobile Navigation Drawer
   * Controls open/close state, ARIA attributes, and keyboard Escape dismissal.
   */
  const navToggle = document.querySelector('.nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (navToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('hidden', '');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    const openDrawer = () => {
      mobileDrawer.removeAttribute('hidden');
      mobileDrawer.classList.add('is-open');
      navToggle.setAttribute('aria-expanded', 'true');
    };

    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    // Close drawer after selecting any link
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    // Close drawer with Escape key for keyboard accessibility
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        closeDrawer();
        navToggle.focus();
      }
    });
  }

  /**
   * 2. Copy Email / Text Button
   * Uses navigator.clipboard when available, with a safe DOM fallback.
   */
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const textToCopy = button.getAttribute('data-copy');
      if (!textToCopy) return;

      const originalLabel = button.textContent.trim();

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(textToCopy);
        } else {
          // Fallback for non-HTTPS local file inspection
          const helper = document.createElement('textarea');
          helper.value = textToCopy;
          helper.setAttribute('readonly', '');
          helper.style.position = 'absolute';
          helper.style.left = '-9999px';
          document.body.appendChild(helper);
          helper.select();
          document.execCommand('copy');
          document.body.removeChild(helper);
        }

        button.textContent = 'Copied';
        setTimeout(() => {
          button.textContent = originalLabel;
        }, 1800);
      } catch (_err) {
        button.textContent = 'Unavailable';
        setTimeout(() => {
          button.textContent = originalLabel;
        }, 1800);
      }
    });
  });

  /**
   * 3. Projects Archive Filter (projects.html)
   * Filters project rows by data-category without page reload.
   */
  const filterTabs = document.querySelectorAll('[data-filter]');
  const archiveItems = document.querySelectorAll('.archive-item[data-category]');
  const filterCount = document.getElementById('filter-count');

  if (filterTabs.length && archiveItems.length) {
    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const selected = tab.getAttribute('data-filter');

        filterTabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });

        let visibleCount = 0;
        archiveItems.forEach((item) => {
          const categories = (item.getAttribute('data-category') || '').split(/\s+/);
          const matches = selected === 'all' || categories.includes(selected);
          item.classList.toggle('is-hidden', !matches);
          if (matches) visibleCount += 1;
        });

        if (filterCount) {
          filterCount.textContent = `Showing ${visibleCount} of ${archiveItems.length} projects`;
        }
      });
    });
  }

  /**
   * 4. Dynamic Footer Year
   */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
