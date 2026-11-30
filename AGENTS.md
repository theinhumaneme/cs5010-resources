# AGENTS.md

Guidance for coding agents working in this repository. Read this before changing anything.
For the human-facing overview, see `README.md`.

## What this is

A static Hugo site of narrated video lessons and articles for CS5010 Programming Design Paradigms
(Java): design patterns, code smells, testing and OOP fundamentals. Live at https://cs5010.pages.dev/,
deployed to Cloudflare Pages.

- **Hugo** (extended, 0.170+) with **Dart Sass**. Node >= 24.13 (`.node-version`).
- **Theme:** Doks, as the git submodule `themes/doks-core`, wired in through mounts in
  `config/_default/module.toml`, plus Thulite packages from `node_modules/@thulite/*`.

## Golden rules

1. **Never edit `themes/doks-core/`.** It is a pinned submodule (`git submodule status`). To change
   theme behavior, override the file in the project tree: Hugo resolves project `layouts/`,
   `assets/`, `data/`, `i18n/` and `static/` before the theme's (see the mount order in
   `module.toml`). If a build leaves stray files in the submodule (for example
   `themes/doks-core/assets/jsconfig.json`), delete them so the submodule stays clean.
2. **Respect the Content Security Policy.** `static/_headers` sets `script-src 'self'` and
   `style-src 'self'`. That means:
   - no inline `<script>`, `onclick=` handlers, `<style>` blocks or `style=""` attributes in layouts,
     shortcodes or Markdown;
   - JS goes in `assets/js/` (imported from `custom.js`, bundled into `app.js`), styles in
     `assets/scss/common/_custom.scss`;
   - no CDN scripts, fonts or stylesheets; the only allowed iframe origin is
     `https://www.youtube-nocookie.com`.
   If you truly need a new origin, change `static/_headers` deliberately and say so.
3. **Bootstrap's JavaScript is off** (`doks.bootstrapJavascript = false`). `data-bs-*` behaviors
   (collapse, dropdown) do nothing. Use native elements (`<details>`) or write a small script in
   `assets/js/`. **Keep `doks.scrollSpy = false`**: the theme's ScrollSpy is still bundled (with the
   search modal), and when on it hijacks every in-page link click and scrolls to the raw offset,
   ignoring `scroll-margin-top`, so headings land under the sticky navbar. `assets/js/custom.js`
   has its own scrollspy for the lesson TOC.
4. **Don't deploy, push or commit unless asked.** Deployment publishes to the live site.
5. **Browser storage can be unavailable** (blocked cookies, some privacy modes). Wrap every
   `localStorage` access in try/catch. One uncaught storage error at the top level aborts the whole
   `app.js` bundle, taking down every site script; that is why `assets/js/tabs.js` exists (below).

## Layout of the repo

| Path | What it is |
| --- | --- |
| `content/<section>/<slug>/index.md` | One lesson per page bundle. Sections: `patterns`, `code-smells`, `testing`, `fundamentals`. |
| `content/<section>/_index.md` | Section landing page. Sets `type: "blog"` and cascades it to every lesson. |
| `data/course.toml` | Section order (`order`) for cross-section Prev/Next and the 404 catalog; `series` lists sections shown as "Part N of M". |
| `data/navigation.toml` | Groups and reading order for each section (sidebar, section index, Prev/Next). |
| `layouts/blog/single.html` | Lesson page: breadcrumb, "In this section" sidebar, "On this page" TOC, Prev/Next. Overrides the theme. |
| `layouts/blog/list.html` | Section index: every lesson on one page, grouped, with "Jump to" links. Overrides the theme. |
| `layouts/_partials/nav/` | `section-groups.html` (builds the ordered groups from the data file) and `section-menu.html`. |
| `layouts/home.html` | Home page (the theme's `home.html` is excluded in `module.toml`). |
| `layouts/_shortcodes/lesson-video.html` | `{{< lesson-video youtube="ID" title="..." >}}` |
| `layouts/_markup/render-codeblock-mermaid.html` | Swaps Mermaid blocks for pre-rendered SVGs. |
| `layouts/_markup/render-table.html` | Wraps Markdown tables in `.table-responsive` so wide tables scroll instead of widening the page on phones. Column alignment uses `text-start`/`text-center`/`text-end` classes, not `style=""` (CSP). |
| `layouts/404/single.html` | 404 page: "Did you mean", search button, full lesson catalog. |
| `layouts/_partials/main/blog-meta.html` | Lesson meta line (date and reading time only). Overrides the theme. |
| `layouts/_partials/head/script-header.html` | Loads `js/zen-init.js` as a blocking `<head>` script. |
| `assets/js/custom.js` | Bundle entry for site JS (imported by the theme's `app.js`): TOC scrollspy and closing the mobile drop-downs, then imports the files below. |
| `assets/js/progress.js` | Mark as read, read checkmarks, "X of N read" counters, resume on the home page. |
| `assets/js/keyboard.js` | Shortcuts: ← / → previous/next lesson, `/` opens search (by sending the theme's Ctrl+K). |
| `assets/js/jump-spy.js` | Highlights the current group in the section page's sticky jump bar. |
| `assets/js/notfound.js` | 404 "Did you mean" (fuzzy match on the URL; needs no storage). |
| `assets/js/zen.js`, `assets/js/zen-init.js` | Zen mode (see below). |
| `assets/js/tabs.js` | **Copy of the theme's `tabs.js`** with storage wrapped in try/catch (the theme's version throws when storage is blocked and kills the bundle). When updating the submodule, diff the theme's `tabs.js` against this copy and carry over upstream changes. |
| `assets/scss/common/_custom.scss` | Site styles; imports `_progress.scss` (styles for JS-driven state) and `_zen.scss` at the end. |
| `config/_default/` | `hugo.toml` (permalinks, outputs), `params.toml` (Doks options), `menus/menus.en.toml` (top nav). |
| `static/_headers`, `static/_redirects` | Cloudflare Pages headers (CSP) and redirects. |
| `static/diagrams/` | Generated Mermaid SVGs. Committed, never hand-edited. |
| `scripts/` | `render-mermaid.mjs`, `check-page.mjs`, `preview-diagrams.mjs`, `deploy.sh`. |
| `hugo_stats.json` | Written by the build (used for CSS purging). Commit it when it changes. |

`netlify.toml` and the `de`/`nl` blocks in `languages.toml` are leftovers from the Doks starter. Only
English is built (`disableLanguages`), and deployment is Cloudflare. Don't treat them as the source
of truth.

## Commands

```bash
npm ci                    # install deps (needed before any build; theme mounts read node_modules)
npm run dev               # dev server on http://localhost:1313 (rewrites public/ with localhost URLs)
hugo --gc -d /tmp/x       # one-off build into a throwaway dir; preferred for verification
npm run diagrams          # render new/changed Mermaid blocks, prune orphaned SVGs
npm run diagrams -- --force
npm run format            # Prettier
node scripts/check-page.mjs /patterns/state-pattern/ out   # CSP violations, broken images, light/dark screenshots (needs a build in public/ or SITE_PUBLIC=<dir>)
scripts/deploy.sh --dry-run                                # production build + checks, no upload
```

The Dart Sass deprecation warnings from Bootstrap during builds are expected; ignore them. Treat any
`ERROR` or `WARN` from the templates (for example `data/navigation.toml: no page ...`) as a real
problem. `puppeteer` comes in transitively through `@mermaid-js/mermaid-cli`; don't add it as a
direct dependency.

## Adding or editing a lesson

1. Copy an existing lesson's folder in the same section, for example
   `content/patterns/adapter-pattern/`. Keep the folder name equal to `slug`, because permalinks are
   `/<section>/:slug/`.
2. Front matter fields used by the site: `title`, `slug`, `description` (meta description), `summary`
   (lead paragraph and card text), `date`, `lastmod`, `weight`, `tags`,
   `params.seo.title` and `params.seo.description`. Leave `draft: false` for published lessons.
3. **Register it in `data/navigation.toml`** under the right section and group, in reading order.
   Unlisted lessons still show up, but in a trailing "More" group. Sections without an entry
   (`testing`, `fundamentals`) are ordered by `weight`, then date, then title.
4. Embed the video with `lesson-video` and a YouTube ID. Local `src="/videos/..."` embeds are for
   testing only; `deploy.sh` refuses a production deploy that still has them, and video and audio
   files are gitignored.
5. Diagrams: write ` ```mermaid {alt="..." caption="..."} ` blocks, always with a meaningful `alt`.
   Then run `npm run diagrams` and commit the new `static/diagrams/*.svg`. SVG files are named by the
   MD5 of the block's trimmed source, so **any edit to a Mermaid block needs a re-render**. Otherwise
   the build fails with "Mermaid diagram not pre-rendered".
6. Use `##` and `###` headings for sections. The TOC is built from levels 2 to 3 (`markup.toml`) and
   anchors are GitHub-style.

### Writing style for lessons

Match the existing articles: open on a concrete bug or design problem, mention the narrated video,
then follow the video section by section. Typical arc: the problem → the naive version → why it
breaks → the key idea → building it in Java → anatomy or diagram → JDK or real-world examples →
commonly confused alternatives → when *not* to use it → recap → further reading. Write short,
plain sentences addressed to the reader ("you"). Use modern Java (records, sealed classes, lambdas)
where it fits.

## Changing navigation or layout

- The top nav is `config/_default/menus/menus.en.toml` (`[[main]]`). Add a new section there, to
  `mainSections` and `seo.schemas.article` in `params.toml`, and to `[permalinks]` in `hugo.toml`.
  Give its `_index.md` `type: "blog"` plus `cascade: type: "blog"`.
- Lessons render through `layouts/blog/single.html`, not the theme's docs `single.html`. Body classes
  include `blog` with `single`/`list`, and the theme styles `.blog .card` with large margins and a
  hover scale; scope overrides as the existing `.lesson-*` rules do.
- Use CSS variables (`var(--bs-body-color)`, `var(--bs-link-color)`, `var(--bs-border-color)`) so
  light and dark mode both work. The theme's dark mode colors every `<a>`, so neutral links need an
  explicit, more specific color.
- The grid has **16 columns** (`$grid-columns: 16`), so the lesson layout is 3 + 10 + 3 at `xl`.

## Verifying a change

1. Build into a temp dir and check for template errors and warnings. The SEO plugin's
   "Description too short/long" WARNs (mostly tag pages) were there before; don't add new ones on
   lesson pages.
2. For CSS or JS changes, also build with `HUGO_ENVIRONMENT=production hugo --gc --minify -d <dir>`
   and test that output: it is the only build that runs PurgeCSS.
3. For layout or CSS changes, look at the page in both color modes and at phone width (about 390px),
   and check that `document.documentElement.scrollWidth` doesn't exceed the viewport.
   `scripts/check-page.mjs` does light/dark screenshots and catches CSP violations.
4. Headless-browser gotchas: the site uses smooth scrolling, so wait a couple of seconds after a
   programmatic scroll. Lazy diagrams and the video embed make lesson pages grow as you scroll, so to
   reach the end, scroll to the bottom repeatedly until the height settles. To test 404 behavior,
   serve `404/index.html` with status 404 for unknown paths (as Cloudflare does); a plain static
   server won't.
5. Run `git status` and confirm nothing changed inside `themes/doks-core` (delete the
   `assets/jsconfig.json` that builds leave there).

## Site conventions and the JS hook contract

### Course order and Prev/Next

- `data/course.toml` holds `order` (fundamentals, patterns, code-smells, testing) and `series`
  (sections whose lessons show "Part N of M"). Add new sections to `order`.
- Prev/Next in `layouts/blog/single.html` continues across sections: the last lesson's Next is the
  first lesson of the next section in `order`, and the first lesson's Prev is the last lesson of the
  previous section (grouping order from `nav/section-groups.html`). The pager label then reads
  "Next · <section title>". Keep `rel="prev"` / `rel="next"` on those links: JS binds the arrow keys to them.

### Sidebar

`nav/section-menu.html` renders each named group as a plain uppercase label followed by its
lessons, all expanded. It is shared by the desktop sidebar and the mobile drop-down. **Don't make
the groups collapsible:** that was tried with `<details>`, and the theme's global `details` styling
(boxes, padding, horizontal scrollbar) made the sidebar look broken. The site owner preferred the
flat list.

### Section index pages

The jump bar (`nav.jump-bar`) is sticky below the navbar, and `.section-group` has a matching
`scroll-margin-top`, so jumping to a group doesn't hide its heading. If you change the navbar or bar
height, update `$jump-bar-top` / `$jump-bar-height` in `_custom.scss` and the `rootMargin` in
`jump-spy.js` (IntersectionObserver `rootMargin` accepts px or %, not rem).

### Browser storage keys

All keys are prefixed `cs5010:`. `cs5010:read` = `{"<relpermalink>": <timestamp ms>}`;
`cs5010:last` = `{url, title, section, sectionTitle, ts}` (written on every lesson visit, read by
the home page resume banner); `cs5010:zen` = `'1'` or absent. A lesson is auto-marked read once the
end-of-lesson row is on screen after the reader has scrolled (or after 20s on the page), and the
button toggles it manually.

### `data-*` hooks used by `assets/js/*` (do not remove or rename)

- `article.lesson-content[data-lesson-url][data-lesson-title][data-lesson-section][data-section-title]`
- `button[data-mark-read]` (hidden by default) inside `.lesson-progress-row`, before the pager
- `[data-lesson-link="<relpermalink>"]` on sidebar/mobile menu links, `.lesson-card`, and 404 catalog links
- `.jump-bar-progress[data-section-progress][data-section-total]`, `.jump-bar-link[data-group-id]`,
  `section.section-group[id]`
- Home: `[data-resume]` containing `a[data-resume-link]` and `[data-resume-section]`;
  `.home-progress[data-section-progress][data-section-total]` (totals are computed in the template)
- 404: `[data-did-you-mean]` (contains an `a`) and `button[data-open-search]`
- Pager links `a[rel=prev]`, `a[rel=next]`; TOC `nav#toc[data-scrollspy]`

### CSS purging

Production builds (`HUGO_ENVIRONMENT=production`) run PurgeCSS against `hugo_stats.json`; dev
builds and `npm run dev` don't, so **a style can work locally and vanish in production.** Two rules
in `config/postcss.config.js`:

- Classes that exist only in JavaScript (added or toggled at runtime, like `is-read`, `is-active`,
  `zen`) aren't in `hugo_stats.json`: add them to `safelist`.
- **Attribute selectors are purged too**, because `hugo_stats.json` records only tags, classes and
  ids. If you style `[data-foo]`, add `data-foo` to `dynamicAttributes` (as done for
  `data-lesson-link`, `data-mark-read` and `data-section-progress`), or style a class instead.

Check new styles in a production build. `hugo_stats.json` is rewritten by every build: rebuild
before committing so it is current.

### Zen mode

Distraction-free reading on lesson pages. Toggle: `button[data-zen-toggle]` in `layouts/blog/single.html`, key `z`
(Esc exits). State is the class `zen` on `<html>`, persisted in `localStorage['cs5010:zen']` (`'1'` or absent).
`assets/js/zen-init.js` is a tiny blocking script in `<head>` (via `layouts/_partials/head/script-header.html`)
that re-applies it before first paint, only on lesson paths (`/(patterns|code-smells|testing|fundamentals)/<slug>/`).
`assets/js/zen.js` (bundled in `app.js`) handles toggling, keeps the reader's place, and creates the
`[data-zen-exit]` button. All styles live in `assets/scss/common/_zen.scss`, scoped to `html.zen body.blog.single`;
the progress bar is CSS scroll-driven. The classes `zen` and `zen-exit` are JS-only, so they are in the PurgeCSS
safelist. If you add page chrome that should hide in zen, add its selector to the hide list in `_zen.scss`.

### Taxonomies and tags

- There is no `categories` taxonomy (every lesson's category just repeated its section). Don't add
  `categories:` to front matter; old `/categories/*` URLs redirect in `static/_redirects`.
  `layouts/_partials/main/blog-meta.html` shows only date and reading time.
- Tags are topic-specific only. No catch-all tags such as `java`, `gof`, `refactoring` or `testing`
  (every lesson would carry them).
