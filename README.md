# CS5010 Resources

Narrated video lessons and articles for **CS5010 Programming Design Paradigms** at Northeastern University: design patterns, code smells, testing and object-oriented fundamentals in Java.

Live site: https://cs5010.pages.dev/

## Built with

This website was built using [manim-anything](https://github.com/theinhumaneme/manim-anything).

The site itself is a [Hugo](https://gohugo.io/) site using the [Doks](https://github.com/thuliteio/doks) theme (Thulite), deployed to Cloudflare Pages.

## What's inside

Each lesson pairs a narrated video (embedded from YouTube, privacy-enhanced mode) with an article that follows the video section by section. Lessons start from a concrete bug or design problem, then cover the idea, a running Java example, diagrams, its real cost, and when *not* to use it.

| Section | Path | Lessons |
| --- | --- | --- |
| **Programming Fundamentals** | `content/fundamentals/` | Polymorphism, encapsulation, dynamic dispatch |
| **Design Patterns** | `content/patterns/` | All 23 Gang of Four patterns: creational (Abstract Factory, Builder, Factory Method, Prototype, Singleton), structural (Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy) and behavioral (Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor) |
| **Code Smells** | `content/code-smells/` | The 23 smells from the CS5010 refactoring guide: how to spot each one, the refactoring that removes it, and when it's fine to leave it |
| **Testing** | `content/testing/` | Unit tests with JUnit 5, coverage with JaCoCo, mutation testing with PIT, test doubles with Mockito, and test-driven development |

Each lesson lives in its own folder as `index.md`. Besides HTML, every page also gets a Markdown output (`index.md`), and the home page gets an `llms` output, so the content is easy to read for tools and LLMs. Search runs on a FlexSearch index built at compile time.

## How it works

- **Videos:** the `lesson-video` shortcode (`layouts/_shortcodes/lesson-video.html`) embeds a lesson's video from `youtube-nocookie.com`:

  ```md
  {{< lesson-video youtube="hHsW2_N4Cjs" title="Abstract Factory" >}}
  ```

- **Diagrams:** class and flow diagrams are written as ` ```mermaid ` code blocks in the Markdown. The site's Content Security Policy (`script-src 'self'; style-src 'self'`) blocks client-side Mermaid, so `npm run diagrams` (`scripts/render-mermaid.mjs`) pre-renders each block into light and dark SVGs in `static/diagrams/`, with all styles baked in. The files are named by the MD5 hash of the block's source. The render hook `layouts/_markup/render-codeblock-mermaid.html` swaps each block for the matching SVG, picked to fit the site's color mode. Mermaid blocks take `alt` and `caption` attributes.
- **Security headers:** a strict CSP and other headers are set in `static/_headers`.

## Development

Requirements: Node.js >= 24.13.0, Hugo (extended, 0.170+) and Dart Sass.

```bash
npm install
npm run dev       # local dev server at http://localhost:1313
npm run build     # production build into public/
npm run format    # format with Prettier
```

### Adding a lesson

1. Create `content/<section>/<slug>/index.md` with front matter (`title`, `description`, `summary`, `categories`, `tags`, `weight`). Copy it from an existing lesson.
2. Embed the video with the `lesson-video` shortcode.
3. Write diagrams as Mermaid blocks, then run `npm run diagrams` to render them. Use `-- --force` to re-render all of them. Diagrams that no longer exist are pruned.
4. Commit the generated SVGs in `static/diagrams/` along with the content.

### Checking pages

```bash
# Serve public/ with the real headers and load a page in headless Chrome:
# reports CSP violations and broken images, and saves light/dark screenshots
node scripts/check-page.mjs /patterns/state-pattern/ out-prefix

# Preview rendered diagrams side by side in light and dark mode
node scripts/preview-diagrams.mjs static/diagrams out.png [hash-prefix]
```

## Deployment

`scripts/deploy.sh` builds the site into a fresh temp directory, checks it, and deploys it to Cloudflare Pages (project `cs5010`) through Wrangler:

```bash
scripts/deploy.sh             # production deploy (asks before uploading)
scripts/deploy.sh --preview   # preview deploy
scripts/deploy.sh --dry-run   # build and checks only
```

Log in once with `npx wrangler login`, or set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

## License

See [LICENSE](LICENSE).
