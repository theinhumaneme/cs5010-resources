// Section index: highlight the jump-bar link of the group in view.
(function () {
  const bar = document.querySelector('nav.jump-bar');
  if (!bar || !('IntersectionObserver' in window)) return;

  const byId = new Map();
  for (const a of bar.querySelectorAll('a.jump-bar-link[data-group-id]')) {
    const group = document.getElementById(a.dataset.groupId);
    if (group) byId.set(group, a);
  }
  if (byId.size === 0) return;

  const groups = Array.from(byId.keys());
  const visible = new Set();
  let current = null;

  function setActive(link) {
    if (link === current) return;
    current = link;
    for (const l of byId.values()) {
      l.classList.toggle('is-active', l === link);
      if (l === link) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    }
    // Phones: the bar scrolls sideways. Scroll only the bar, never the page.
    if (link && bar.scrollWidth > bar.clientWidth) {
      const left = link.getBoundingClientRect().left - bar.getBoundingClientRect().left + bar.scrollLeft;
      bar.scrollTo({ left: Math.max(0, left - (bar.clientWidth - link.offsetWidth) / 2) });
    }
  }

  function update() {
    // First group intersecting the band under the sticky bars; else the last one above it.
    let g = groups.find((x) => visible.has(x));
    if (!g) {
      for (const x of groups) {
        if (x.getBoundingClientRect().top < 128) g = x;
        else break;
      }
    }
    setActive(g ? byId.get(g) : null);
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      update();
    },
    { rootMargin: '-128px 0px -55% 0px' }
  );
  groups.forEach((g) => io.observe(g));
})();
