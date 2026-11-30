// Zen mode: distraction-free reading on lesson pages. State = class "zen" on <html>, persisted in
// localStorage 'cs5010:zen' ('1' or absent). assets/js/zen-init.js applies it before first paint.
(function () {
  const KEY = 'cs5010:zen';
  const root = document.documentElement;
  const article = document.querySelector('article.lesson-content');
  if (!article) return; // lesson pages only

  const toggle = document.querySelector('[data-zen-toggle]');
  const label = toggle && toggle.querySelector('[data-zen-label]');

  // Exit control, created here so the layout stays free of JS-only markup.
  const exit = document.createElement('button');
  exit.type = 'button';
  exit.className = 'zen-exit btn btn-sm btn-outline-secondary';
  exit.setAttribute('data-zen-exit', '');
  exit.title = 'Exit zen mode (Esc)';
  exit.innerHTML = 'Exit zen <kbd>Esc</kbd>';
  exit.hidden = true;
  document.body.appendChild(exit);

  function persist(on) {
    try {
      if (on) localStorage.setItem(KEY, '1');
      else localStorage.removeItem(KEY);
    } catch (e) {}
  }

  function sync() {
    const on = root.classList.contains('zen');
    if (toggle) toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (label) label.textContent = on ? 'Exit zen mode' : 'Zen mode';
    exit.hidden = !on;
  }

  // The block at the top of the viewport, so we can keep the reader's place across the layout change.
  function anchor() {
    const blocks = article.querySelectorAll('.lesson-header, .lead, .lesson-body > *');
    for (const el of blocks) {
      const r = el.getBoundingClientRect();
      if (r.bottom > 1) return { el, top: r.top };
    }
    return null;
  }

  function set(on) {
    if (root.classList.contains('zen') === on) return;
    const a = anchor();
    root.classList.toggle('zen', on);
    persist(on);
    sync();
    if (a) {
      const delta = a.el.getBoundingClientRect().top - a.top;
      if (delta) window.scrollBy({ top: delta, left: 0, behavior: 'instant' });
    }
  }

  function typing(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    if (typing(document.activeElement) || typing(e.target)) return;
    if (document.querySelector('.modal.show') || document.body.classList.contains('modal-open')) return;
    if (e.key === 'z' || e.key === 'Z') {
      e.preventDefault();
      set(!root.classList.contains('zen'));
    } else if (e.key === 'Escape' && root.classList.contains('zen')) {
      e.preventDefault();
      set(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-zen-toggle]')) set(!root.classList.contains('zen'));
    else if (e.target.closest('[data-zen-exit]')) set(false);
  });

  sync();
})();
