// 404 page: suggest the closest lesson to the URL that was requested. Needs no storage.
(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // --- 404: did you mean -------------------------------------------------------------------

  const dym = $('[data-did-you-mean]');
  if (dym) {
    const lastSeg = (p) => (p.split('/').filter(Boolean).pop() || '').replace(/\.html?$/, '');
    const tokens = (s) =>
      decodeURIComponent(s).toLowerCase().replace(/-pattern/g, '').split(/[^a-z0-9]+/).filter(Boolean);
    const lev = (a, b) => {
      let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
      for (let i = 1; i <= a.length; i++) {
        const cur = [i];
        for (let j = 1; j <= b.length; j++) {
          cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        }
        prev = cur;
      }
      return prev[b.length];
    };
    const sim = (a, b) => {
      const sa = a.join(' ');
      const sb = b.join(' ');
      if (!sa || !sb) return 0;
      const ratio = 1 - lev(sa, sb) / Math.max(sa.length, sb.length);
      // token overlap, counting near-identical tokens (typos) as matches
      const hits = a.filter((t) => b.some((u) => t === u || 1 - lev(t, u) / Math.max(t.length, u.length) >= 0.75));
      const overlap = hits.length / Math.max(a.length, b.length);
      return Math.max(ratio, overlap);
    };

    let seg = '';
    try { seg = lastSeg(location.pathname); } catch (e) { /* ignore */ }
    const want = tokens(seg);
    let best = null;
    let bestScore = 0;
    for (const a of $$('a[data-lesson-link]')) {
      const score = sim(want, tokens(lastSeg(a.dataset.lessonLink)));
      if (score > bestScore) {
        bestScore = score;
        best = a;
      }
    }
    const target = $('a', dym);
    if (best && bestScore >= 0.5 && target) {
      target.href = best.dataset.lessonLink;
      target.textContent = best.textContent.trim();
      dym.hidden = false;
    }
  }
})();
