// Keyboard shortcuts: Left/Right = prev/next lesson, "/" = open search.
(function () {
  function openSearch() {
    // search-modal.js listens for Ctrl+K on document.
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }));
  }

  function typing(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    if (typing(document.activeElement) || typing(e.target)) return;
    // Leave arrow keys alone where they scroll or move focus (code blocks, tabs).
    if (e.target.closest && e.target.closest('pre, .highlight, [role="tablist"], [role="tab"]')) return;
    if (document.querySelector('.modal.show') || document.body.classList.contains('modal-open')) return;

    if (e.key === '/') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const link = document.querySelector(e.key === 'ArrowLeft' ? 'a[rel~="prev"]' : 'a[rel~="next"]');
      if (link && link.href) {
        e.preventDefault();
        location.href = link.href;
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-search]')) {
      e.preventDefault();
      openSearch();
    }
  });
})();
