// Portfolio website behaviour: mobile menu, theme toggle, footer year.
(function () {
  'use strict';

  // --- Mobile navigation toggle ---
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the menu after choosing a link (single-page navigation).
    navMenu.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // --- Dark / light theme toggle, persisted in localStorage ---
  var themeToggle = document.getElementById('themeToggle');
  var themeLabel = document.getElementById('themeToggleLabel');
  var root = document.documentElement;

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function renderThemeLabel() {
    if (themeLabel) {
      themeLabel.textContent =
        currentTheme() === 'dark' ? 'Light mode' : 'Dark mode';
    }
  }

  renderThemeLabel();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (e) { /* storage unavailable: theme applies for this visit */ }
      renderThemeLabel();
    });
  }

  // --- Footer year ---
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
