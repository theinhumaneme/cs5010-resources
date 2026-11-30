// Read progress and resume (404 suggestions live in notfound.js). All storage access is wrapped in try/catch;
// when localStorage is unavailable the JS-revealed elements simply stay hidden.
//
// localStorage schema:
//   cs5010:read = {"<relpermalink>": <timestamp ms>, ...}
//   cs5010:last = {url, title, section, sectionTitle, ts}
(function () {
  const READ_KEY = 'cs5010:read';
  const LAST_KEY = 'cs5010:last';
  // Auto-mark rule: a lesson counts as read when the end of the page (.lesson-progress-row,
  // just above the pager) is on screen AND the reader has actually scrolled/interacted, or has
  // been on the page for at least MIN_DWELL_MS. This stops short pages from being marked on load.
  const MIN_DWELL_MS = 20000;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function load(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v && typeof v === 'object' ? v : null;
    } catch (e) {
      return null;
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }
  function storageOk() {
    try {
      localStorage.setItem('cs5010:probe', '1');
      localStorage.removeItem('cs5010:probe');
      return true;
    } catch (e) {
      return false;
    }
  }

  if (!storageOk()) return;

  const article = $('article.lesson-content[data-lesson-url]');
  const pageUrl = article ? article.dataset.lessonUrl : null;

  const getRead = () => load(READ_KEY) || {};
  const isRead = (url) => !!url && Object.prototype.hasOwnProperty.call(getRead(), url);

  function setRead(url, on) {
    const read = getRead();
    if (on) read[url] = read[url] || Date.now();
    else delete read[url];
    save(READ_KEY, read);
    render();
  }

  // --- rendering ---------------------------------------------------------------------------

  function renderLinks(read) {
    for (const el of $$('[data-lesson-link]')) {
      el.classList.toggle('is-read', Object.prototype.hasOwnProperty.call(read, el.dataset.lessonLink));
    }
  }

  function renderSections(read) {
    for (const el of $$('[data-section-progress]')) {
      const prefix = '/' + el.dataset.sectionProgress + '/';
      const total = parseInt(el.dataset.sectionTotal, 10) || 0;
      const count = Object.keys(read).filter((u) => u.startsWith(prefix)).length;
      const shown = total ? Math.min(count, total) : count;
      el.textContent = `${shown} of ${total} read`;
      el.hidden = shown === 0;
    }
  }

  function renderButton(read) {
    const btn = $('[data-mark-read]');
    if (!btn || !pageUrl) return;
    const on = Object.prototype.hasOwnProperty.call(read, pageUrl);
    btn.hidden = false;
    btn.setAttribute('aria-pressed', String(on));
    btn.classList.toggle('is-read', on);
    btn.textContent = on ? '✓ Read' : 'Mark as read';
    btn.title = on ? 'Click to mark as unread' : 'Mark this lesson as read';
  }

  function render() {
    const read = getRead();
    renderLinks(read);
    renderSections(read);
    renderButton(read);
  }

  render();
  window.addEventListener('storage', (e) => {
    if (e.key === READ_KEY || e.key === null) render();
  });

  // --- lesson page: button, auto-mark, last-visited ----------------------------------------

  if (article && pageUrl) {
    const btn = $('[data-mark-read]');
    let manual = false; // once the reader toggles the button, never auto-mark again this visit
    if (btn) {
      btn.addEventListener('click', () => {
        manual = true;
        setRead(pageUrl, !isRead(pageUrl));
      });
    }

    save(LAST_KEY, {
      url: pageUrl,
      title: article.dataset.lessonTitle || document.title,
      section: article.dataset.lessonSection || '',
      sectionTitle: article.dataset.sectionTitle || '',
      ts: Date.now(),
    });

    const row = $('.lesson-progress-row') || $('.lesson-pager');
    if (row && 'IntersectionObserver' in window) {
      const start = Date.now();
      let interacted = false;
      let visible = false;
      let timer = 0;

      const maybeMark = () => {
        if (manual || !visible || isRead(pageUrl)) return;
        if (interacted || Date.now() - start >= MIN_DWELL_MS) {
          setRead(pageUrl, true);
          return;
        }
        // Visible without interaction (short page): re-check once the dwell time has passed.
        clearTimeout(timer);
        timer = setTimeout(maybeMark, MIN_DWELL_MS - (Date.now() - start) + 50);
      };

      const onInteract = () => {
        interacted = true;
        maybeMark();
      };
      window.addEventListener('scroll', onInteract, { passive: true });
      window.addEventListener('wheel', onInteract, { passive: true });
      window.addEventListener('touchmove', onInteract, { passive: true });

      new IntersectionObserver((entries) => {
        for (const e of entries) visible = e.isIntersecting;
        maybeMark();
      }).observe(row);
    }
  }

  // --- home: resume ------------------------------------------------------------------------

  const resume = $('[data-resume]');
  if (resume) {
    const last = load(LAST_KEY);
    const link = $('a[data-resume-link]', resume);
    if (last && last.url && link && last.url !== location.pathname) {
      link.href = last.url;
      link.textContent = last.title || last.url;
      const sec = $('[data-resume-section]', resume);
      if (sec) sec.textContent = last.sectionTitle ? `in ${last.sectionTitle}` : '';
      resume.hidden = false;
    }
  }

})();
