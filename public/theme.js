// Theme: follows the OS setting. The toggle switches it for the current page view only;
// nothing is stored, so the next visit follows the OS setting again.
(function () {
  var root = document.documentElement;

  // Clear a choice saved by the earlier version of this script.
  try { localStorage.removeItem('theme'); } catch (e) {}

  function current() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function label(btn) {
    btn.setAttribute('aria-label', current() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    label(btn);
    btn.addEventListener('click', function () {
      root.setAttribute('data-theme', current() === 'dark' ? 'light' : 'dark');
      label(btn);
    });
  });
})();
