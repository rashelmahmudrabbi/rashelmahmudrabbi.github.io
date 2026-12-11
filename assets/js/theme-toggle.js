// Design toggle: Glass (new, default) <-> Classic (old portfolio look).
// Independent from light/dark mode (data-theme / rmr_theme in main.js).
(function () {
  var KEY = 'rmr_design';
  function current() {
    return document.documentElement.getAttribute('data-design') === 'classic' ? 'classic' : 'glass';
  }
  function apply(design) {
    document.documentElement.setAttribute('data-design', design);
    try { localStorage.setItem(KEY, design); } catch (e) {}
    var btn = document.getElementById('designToggle');
    if (btn) {
      var isClassic = design === 'classic';
      btn.setAttribute('aria-pressed', isClassic ? 'true' : 'false');
      btn.setAttribute('aria-label', isClassic ? 'Switch to Glass theme' : 'Switch to Classic theme');
      btn.title = isClassic ? 'Switch to Glass theme' : 'Switch to Classic theme';
      var label = btn.querySelector('.design-toggle-label');
      if (label) label.textContent = isClassic ? 'Glass' : 'Classic';
    }
  }
  document.addEventListener('DOMContentLoaded', function () {
    apply(current());
    var btn = document.getElementById('designToggle');
    if (btn) btn.addEventListener('click', function () {
      apply(current() === 'classic' ? 'glass' : 'classic');
    });
  });
})();
