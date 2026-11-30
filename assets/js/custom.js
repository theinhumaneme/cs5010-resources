// Put your custom JS code here

// Scrollspy for the lesson "On this page" TOC (layouts/blog/single.html).
// Bootstrap's JS is disabled (doks.bootstrapJavascript = false), so this replaces data-bs-spy.
(function () {
  const toc = document.querySelector('nav[data-scrollspy]');
  if (!toc || !('IntersectionObserver' in window)) return;

  const links = Array.from(toc.querySelectorAll('a[href^="#"]'));
  const byId = new Map();
  for (const link of links) {
    const id = decodeURIComponent(link.getAttribute('href').slice(1));
    const heading = document.getElementById(id);
    if (heading) byId.set(heading, link);
  }
  if (byId.size === 0) return;

  const headings = Array.from(byId.keys());
  const visible = new Set();

  function setActive(link) {
    for (const l of links) {
      l.classList.toggle('active', l === link);
      if (l === link) l.setAttribute('aria-current', 'location');
      else l.removeAttribute('aria-current');
    }
    // Keep the active entry in view when the TOC itself scrolls.
    const box = toc.closest('.lesson-toc');
    if (link && box && box.scrollHeight > box.clientHeight) {
      const top = link.offsetTop - box.clientHeight / 2;
      box.scrollTo({ top: Math.max(0, top) });
    }
  }

  function update() {
    // Active = the first visible heading; otherwise the last heading above the viewport.
    let current = headings.find((h) => visible.has(h));
    if (!current) {
      for (const h of headings) {
        if (h.getBoundingClientRect().top < 120) current = h;
        else break;
      }
    }
    setActive(current ? byId.get(current) : null);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      update();
    },
    { rootMargin: '-80px 0px -60% 0px' }
  );
  headings.forEach((h) => observer.observe(h));
})();

// Close the mobile lesson drop-downs after a link inside them is followed.
document.addEventListener('click', function (e) {
  const link = e.target.closest('.lesson-mobile-nav a');
  if (!link) return;
  const details = link.closest('.lesson-mobile-nav > details');
  if (details) details.open = false;
});

import 'js/progress.js';
import 'js/keyboard.js';
import 'js/jump-spy.js';
import 'js/notfound.js';
import 'js/zen.js';
