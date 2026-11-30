// Runs synchronously in <head> (before first paint) so a persisted Zen mode causes no flash.
// Only lesson pages are affected. Keep in sync with assets/js/zen.js (key and path pattern).
(function () {
  try {
    if (localStorage.getItem('cs5010:zen') === '1' && /^\/(patterns|code-smells|testing|fundamentals)\/[^/]+\/$/.test(location.pathname)) {
      document.documentElement.classList.add('zen');
    }
  } catch (e) {}
})();
