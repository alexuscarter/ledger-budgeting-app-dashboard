# CLAUDE.md — Ledger

Conventions for anyone (human or AI) working in this repo. The full plan is in `docs/PLAN.md`.
If a decision changes, update `docs/PLAN.md` and this file together so they never disagree.

## Status

Paused after milestone 3 (Dec 4, 2026). Ledger is the leading candidate for Project 1 of the Front-End Curriculum,
to be rebuilt in Next.js and TypeScript in Weeks 19-20 if chosen in Week 15. Don't start milestone 4a unless the
owner un-pauses it. See "Status" in `docs/PLAN.md`.

## Project

Ledger is a two-page budgeting dashboard (Dashboard `#/`, Transactions `#/transactions`) plus an
internal `styleguide.html`. It is a portfolio project for a junior front-end / design engineer role,
built from the Figma file https://www.figma.com/design/hM4NlOJXwUjRUhwWxF2U7d (start with the
Specs & Handoff page). Bank data is mocked in `data/mock-bank.json`.

## How Claude works in this repo

- Who writes each milestone is in the "Who writes it" column of the build order in `docs/PLAN.md`. Follow it.
- The owner is a student and writes the code. Claude gives **hints and short example snippets**,
  not finished files. Exceptions Claude may write directly: `tokens.css`, docs, and minor HTML/CSS fixes.
- Teach as you go: explain each decision in a sentence or two. No clever code that can't be explained in an interview.
- One milestone at a time from the build order in `docs/PLAN.md`. Each ends with something to open in the
  browser and a suggested commit message. Don't build ahead.
- When a file is created, say in one line what it is for. When asked "why", give the reason, not just the fix.
- **Ask before adding any dependency, tool, library or pattern not in the plan.**
- Never invent colors, spacing, radii or type values. Every value comes from a Figma token.

## Stack

- HTML, CSS, vanilla JavaScript with ES modules. No frameworks, no Tailwind, no bundler, no build step.
- Local server: the VS Code **Live Server** extension (Go Live, http://127.0.0.1:5500, reloads on save) for day-to-day work.
  Fallback, and what the README documents: `python3 -m http.server 8000` from the repo root, then open http://localhost:8000.
- Tests: `node --test` (pure functions only).
- Font: Google Sans Flex (Google Fonts) with a `system-ui` fallback.

## CSS conventions

- Tokens are CSS custom properties named exactly like Figma, slashes become dashes:
  `color/ink` → `--color-ink`, `space/4` → `--space-4`, `radius/card` → `--radius-card`.
- Light tokens on `:root`, dark tokens on `[data-theme="dark"]`. First visit follows
  `prefers-color-scheme`; the user's choice is saved in localStorage; no flash on load.
- Cascade layers in this order: `reset, tokens, base, layout, components, utilities`. `main.css` declares the order and imports files.
- One CSS file per component in `src/css/components/`.
- Class names are BEM, lowercase kebab-case: `block__element--modifier` (e.g. `stat-card__value`, `button--primary`).
- State is styled with attributes first: `aria-current`, `aria-selected`, `aria-expanded`, `data-theme`, `hidden`.
  Modifier classes are only for visual variants.
- Utilities are prefixed `u-` and kept to about six: `u-visually-hidden`, `u-stack` (uses `--stack-gap`),
  `u-cluster`, `u-container`, `u-tabular`, `u-truncate`. A component must look right without any utility; utilities only arrange.
- Forbidden: `!important`, inline styles, hard-coded colors or spacing outside `tokens.css`.
- Type: one class per Figma text style, named after it: `.text-display-h1`, `.text-body-small-medium`, `.text-eyebrow`
  (in `base.css`). `h1`-`h3` default to Display/H1-H3. `.text-muted` sets `--color-ink-muted`.
- Page grid: `.app-layout` with `__sidebar` and `__main` (in `layout.css`). Mobile below 900px: `@media (width < 900px)`.
- Focus ring: `:focus-visible` with a 2px `--color-focus` outline, offset 0 (Figma draws it as an outside stroke).
- Motion: transitions use `var(--motion-duration) var(--motion-ease)`. Reduced motion sets the duration to 0ms in `tokens.css`.
- `[hidden]` is forced to `display: none` in the utilities layer, so the attribute always wins over component `display` rules.

## JavaScript conventions

- `const` and `let` only. camelCase for variables and functions, PascalCase for component functions,
  kebab-case for file names. `donut-chart.js` exports `DonutChart`.
- `// @ts-check` at the top of every JS file; describe parameters with JSDoc. Data shapes
  (`Transaction`, `Category`, `Budget`) are defined once with JSDoc `@typedef`.
- Components are functions that take props and return a DOM element. They render from props only and never read global state.
- Build DOM with small helper functions, not long HTML strings.
- No business logic in DOM code: anything that adds, filters or sorts lives in `src/js/data/selectors.js`.
  Formatting (money, dates) lives in `src/js/data/format.js` and uses `Intl.NumberFormat` / `Intl.DateTimeFormat`.
- Data flows one way: state → render. Never read the DOM to learn the state.
- One store (`store.js`): one state object, `setState`, `subscribe`.
- Event delegation: attach handlers once on the view root.
- Charts (donut, history) are hand-built SVG. Icons are an inline SVG sprite with `stroke="currentColor"`.
- Money is a number in dollars, negative for money out. Left to spend, category shares and savings rate are computed, never stored.

## Accessibility (from the start, not a final pass)

- Semantic HTML and landmarks (`header`, `nav`, `main`), real `<button>` and `<a>` elements.
- Everything works by keyboard; the focus ring is always visible.
- Every chart has a text alternative. Respect `prefers-reduced-motion`. Contrast meets WCAG AA in both themes.

## Folder structure

```
index.html            app shell; views swap by hash route
styleguide.html       every component and state on one page
data/mock-bank.json   fake bank response
assets/               icon sprite and other static files
src/css/              main.css, tokens.css, reset.css, base.css, layout.css, utilities.css, components/
src/js/               main.js, router.js, store.js, api/, data/, components/, views/
tests/                *.test.js for pure functions
docs/                 PLAN.md, decisions.md
```

## Git

- Small commits, Conventional Commit style: `feat: add stat card component`, `chore: ...`, `docs: ...`.
- Log notable decisions as one paragraph each in `docs/decisions.md`.
