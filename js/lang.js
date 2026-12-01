// Language switch and phone menu, copied from ulsh.dk (js/main.js).
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('[data-set-lang]');

  function applyLang(lang) {
    root.lang = lang;
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      applyLang(button.dataset.setLang);
      try { localStorage.setItem('lang', button.dataset.setLang); } catch (e) {}
    });
  });

  applyLang(root.lang);

  // --- Menu button (only shown on phones), the same as on ulsh.dk ---
  var header = document.querySelector('.site-header');
  var menuButton = document.querySelector('.nav-toggle');

  if (header && menuButton) {
    var setMenu = function (open) {
      header.classList.toggle('nav-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
    };

    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    // Close it again: Escape, tapping a link, or tapping anywhere outside the header.
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setMenu(false);
        menuButton.focus();
      }
    });
    header.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('click', function (event) {
      if (!header.contains(event.target)) setMenu(false);
    });
  }
})();