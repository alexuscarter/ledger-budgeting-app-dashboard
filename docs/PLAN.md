# Ledger: Vanilla JS Build Plan and Kickoff Prompt

Dec 4, 2026 · @Alexus

## Status: paused (Dec 4, 2026)

Ledger is paused after milestone 3. The vanilla build is practice, not one of the four portfolio projects in the
Front-End Curriculum, so it does not get the Phase 1 build block (Dec 7 to Jan 8). Phase 1 uses the curriculum's
own weekly builds instead.

Ledger is the leading candidate for **Project 1** of the curriculum (a real app in Next.js and TypeScript with
persistence, Weeks 19-20). The choice is made in Week 15. If chosen, it is rebuilt in Next.js and TypeScript and keeps
`tokens.css`, the layered CSS, the data shape and the Figma handoff conventions from this repo. The milestones below
(4a to 13) describe the vanilla plan and are kept for reference.

## Kickoff prompt for Claude Code

Paste this as your first message in the new chat, and save this whole doc in the repo as `docs/PLAN.md` so Claude Code can read the rest.

```
I'm building Ledger, a budgeting dashboard, as my first portfolio project for a junior front-end / design engineer role. I'm a student, so teach as you go: explain each decision in a sentence or two, keep code readable, and don't write clever code I can't explain in an interview.

Stack: HTML, CSS and vanilla JavaScript (ES modules). No frameworks, no Tailwind, no build step. I will rebuild this in React and TypeScript later, so structure the code so that rebuild is a port, not a rewrite.

The full plan is in docs/PLAN.md. Read it first. It covers decisions (naming, CSS architecture, folder structure), build order, pages, features, the data shape and the definition of done.

Design source: Figma file https://www.figma.com/design/hM4NlOJXwUjRUhwWxF2U7d. Start with the Specs & Handoff page. If the Figma MCP is connected, pull tokens and component details from it. Never invent colors, spacing or type values: every value comes from a token.

Working rules:
1. Before writing code, summarize the plan back to me in 10 lines and propose the repo structure. Wait for my OK.
2. Work in small milestones from the build order. Each milestone ends with something I can open in the browser and a suggested commit message. Don't build ahead.
3. First task: create the repo skeleton, a CLAUDE.md that records the conventions in the plan, and a README stub.
4. Ask before adding any dependency or tool.
5. Semantic HTML, keyboard access and visible focus from the start, not as a final pass.
6. Keep data logic (pure functions) separate from DOM code. Add small tests for the pure functions with node --test.
7. When you create a file, tell me in one line what it is for. When I ask why, give the reason, not just the fix.

Start now with step 1 above.
```

## Project at a glance

Ledger is a two-page budgeting app built in plain HTML, CSS and JavaScript from your finished Figma design, using mock bank data. It exists to show a hiring manager that you can turn a real design system into clean, accessible, responsive code.

|  |  |
| --- | --- |
| Audience | Hiring managers and engineers reviewing a junior front-end or design engineer application |
| What they open | The live demo first (30 seconds), then the README, then the code |
| What they judge | Does it match the design, does it work on a phone, is the CSS organized, is the JS readable, is it accessible |
| Design source | Figma file with Foundations, Components, Desktop and Mobile screens, and a Specs & Handoff page |
| Now | Vanilla HTML, CSS, JS with ES modules, no build step |
| Later | Rebuild in React and TypeScript, keeping the CSS tokens, data shape and pure functions |
| Data | Local mock JSON shaped like a bank API response (shape is on the Specs & Handoff page), Plaid Sandbox only as a stretch goal |

The project is small on purpose. A finished, polished two-page app with tests and a good README beats a large unfinished one.

## Definition of done

The project is finished when every item below is true, not when the last feature is coded.

- [ ] Desktop and mobile match the Figma screens in light and dark
- [ ] No horizontal scroll at 320px, layout holds at 1440px and wider
- [ ] Works with keyboard only, focus ring always visible, charts have text alternatives
- [ ] Contrast meets AA in both themes
- [ ] Loading, empty and error states exist and were tested by breaking the JSON
- [ ] No console errors or warnings
- [ ] `node --test` passes
- [ ] Lighthouse 90 or more for performance, accessibility, best practices and SEO
- [ ] No `!important`, no inline styles, no hard-coded colors or spacing outside `tokens.css`
- [ ] README complete, live link works, repo pinned, `v1.0` tagged

## Key decisions

Use plain CSS with design tokens as custom properties, BEM class names, and a tiny set of utility classes. Skip Tailwind for this version.

| Decision | Choice | Why |
| --- | --- | --- |
| CSS approach | Hand-written CSS, one file per component, tokens in custom properties | Junior interviews test whether you can write and organize CSS. Your design is token-driven and has custom shapes (donut, tooltips), where Tailwind adds little. |
| Tailwind | Not in this build. Consider it during the React rebuild | It is common in job posts, so learning it later on a second project is a plus. Learning it on top of fundamentals is easier than instead of them. |
| Class naming | BEM: `block__element--modifier`, lowercase kebab-case, e.g. `stat-card__value`, `button--primary` | One predictable pattern, flat specificity, easy to explain, and it maps to React component names. |
| State styling | Attributes first: `aria-current`, `aria-selected`, `aria-expanded`, `data-theme`, `hidden`. Modifier classes only for visual variants | Keeps accessibility and styling in sync. |
| Token names | Same as Figma, slashes become dashes: `color/ink` is `--color-ink`, `space/4` is `--space-4`, `radius/card` is `--radius-card` | The Specs & Handoff page lists every CSS variable name. No translation step. |
| Theming | Light tokens on `:root`, dark tokens on `[data-theme="dark"]`, first visit follows `prefers-color-scheme`, choice saved in localStorage | Matches the Theme collection with its Light and Dark modes. |
| CSS order | Cascade layers: `reset, tokens, base, layout, components, utilities` | Controls specificity without `!important`. |
| JS | ES modules, no libraries, `const` and `let`, camelCase for variables and functions, PascalCase for component functions, kebab-case for file names | PascalCase component functions (`StatCard()`) become React components with the same names. |
| Charts | Hand-built SVG for the donut and the history chart | Shows real skill and is the best demo piece. A chart library hides it. |
| Formatting | `Intl.NumberFormat` and `Intl.DateTimeFormat` | No date or money libraries needed. |
| Icons | Inline SVG sprite exported from the Figma icon components, stroke set to `currentColor` | Icons inherit text color in both themes. |
| Font | Google Sans Flex with a system-ui fallback. Check its availability on Google Fonts, otherwise self-host | Figma uses Google Sans Flex as the stand-in for Google Sans. |
| Tooling | No bundler. Run with a local static server (`npx serve` or the VS Code Live Server extension). Tests use `node --test`. Prettier optional | Fewer moving parts. Vite arrives with the React rebuild. |
| Version control | GitHub, small commits, messages like `feat: add stat card component`. Deploy to GitHub Pages or Netlify | A readable commit history is part of the portfolio. |

### Utility classes: keep to about six

Prefix them with `u-` so they are obvious in HTML. Each does one thing and holds no design decisions.

| Class | Does |
| --- | --- |
| `u-visually-hidden` | Hides text visually but keeps it for screen readers |
| `u-stack` | Vertical spacing between children, using a `--stack-gap` property |
| `u-cluster` | Horizontal wrapping row with a gap |
| `u-container` | Max width and side padding |
| `u-tabular` | `font-variant-numeric: tabular-nums` for money columns |
| `u-truncate` | Single-line ellipsis |

Rule: a component must look right without any utility class. Utilities only arrange things.

### Folder structure

```
ledger/
  index.html              single page shell; views swap by hash route
  styleguide.html         every component and state on one page (dev tool and showcase)
  data/mock-bank.json     fake bank response
  src/
    css/
      main.css            @layer order and imports
      tokens.css          light and dark custom properties
      reset.css  base.css  layout.css  utilities.css
      components/         button.css, stat-card.css, donut-chart.css ...
    js/
      main.js             boot, theme, router start
      router.js           hash routing
      store.js            one state object plus subscribe
      api/mock-api.js     fetch wrapper with loading, empty, error
      data/               selectors.js, format.js (pure functions)
      components/         button.js, stat-card.js, donut-chart.js ...
      views/              dashboard.js, transactions.js
  tests/                  selectors.test.js, format.test.js
  docs/                   PLAN.md, decisions.md
  README.md  CLAUDE.md
```

One `index.html` with a hash router (`#/` and `#/transactions`) avoids repeating the shell on every page and maps directly to React Router later.

## Build order

Build tokens first, then components on a style guide page, then assemble the page sections from top to bottom with real data. Components first means each piece is tested on its own in both themes, and sections second means the dashboard comes together fast because the parts already exist.

Who writes it: **You** = you write the code, Claude gives hints and reviews. **Claude** = Claude writes it and you read every line before committing.

| # | Milestone | What it covers | Done when | Who writes it |
| --- | --- | --- | --- | --- |
| 1 | Repo and conventions | Git repo, folder skeleton, `CLAUDE.md`, README stub, local server | A blank page loads with the font and no console errors | Claude (docs and skeleton), you (`index.html`) |
| 2 | Tokens and theme | `tokens.css` with every light and dark variable from the Specs page, the theme switch, `prefers-color-scheme` and localStorage | A test page flips between light and dark with no flash on reload | Claude (`tokens.css`), you (theme script) |
| 3 | Reset, base and layout | Reset, typography classes from the type scale, `u-` utilities, page grid | Headings and body text match the type table | Claude (on request) |
| 4a | Components: small controls | Icon, button, icon button, avatar, category badge, theme switch. Every state: default, hover, focus, disabled | Each matches Figma in light and dark on the style guide | You |
| 4b | Components: form and navigation | Segmented control, nav item, search field, input. Every state | Each matches Figma in light and dark on the style guide | You |
| 4c | Components: data display | Stat card, progress row, list row, table row, tooltip. Every state | Each matches Figma in light and dark on the style guide | You |
| 5 | Data layer | `mock-bank.json`, a fetch wrapper with loading, empty and error results, pure selector functions (totals, left to spend, category shares, monthly history, filter by period), formatters, and tests | `node --test` passes | You |
| 6 | App shell | Sidebar, top bar, mobile bottom nav, hash router, store | Nav links switch views without a reload and the active link is marked | You |
| 7 | Dashboard, top to bottom | Header and period control, stat cards, spending donut with legend, spending history chart, recent transactions. Each section reads from selectors, not hard-coded numbers | The page matches the Figma desktop screen | You |
| 8 | Interactions | Donut and chart hover and keyboard focus with tooltips, period filter recalculating everything, search, row hover | The hover frames in Figma are reproduced | You |
| 9 | Transactions page | Full list with search, category filter, sort and an empty state | "View all" opens it and filters combine correctly | You |
| 10 | Add transaction | Form in a dialog, validation, saved to localStorage, dashboard updates | A new transaction changes every total | You |
| 11 | Responsive pass | Desktop to mobile layout per the Specs page, bottom nav below 900px | It matches the mobile Figma screen at 390px and nothing scrolls sideways at 320px | You |
| 12 | Accessibility pass | Keyboard walk-through, screen reader labels and text alternatives for charts, reduced motion, contrast check, Lighthouse and axe | There are no critical axe issues | You |
| 13 | Ship | Deploy, README with screenshots and a short screen recording, case-study notes, tag `v1.0` | A stranger can open the link and understand the project in a minute | You, Claude reviews the README |

## Pages

Build the dashboard plus one more real page, the Transactions page. One screen alone looks like a design exercise; two screens that share state look like an app.

| Page | Build it? | Why |
| --- | --- | --- |
| Dashboard (`#/`) | Yes, the core | It is your finished Figma screen, in light, dark, desktop and mobile. |
| Transactions (`#/transactions`) | Yes | "View all" needs a destination. It gives you search, filtering and sorting on a list, which are the interactions interviewers ask about. |
| Add transaction | Yes, as a dialog | Forms, validation and updating shared state, without a third route. |
| Style guide (`styleguide.html`) | Yes, internal | Your testing ground while building and a showcase of the design system. |
| Sign-in or connect bank | No | A fake login proves nothing and adds work. Show an empty state with a "Connect a bank" button instead, which doubles as the first-run screen. |
| Budgets, Goals, Reports, Settings | No | Keep them in the nav as disabled items marked "Soon", and say so in the README. Unfinished pages hurt more than missing ones. |
| 404 | Optional | A small fallback view inside the router is enough. |

That makes two real routes plus the style guide.

## Features

The must-haves are what makes the project hireable; the rest only matters if they are finished well.

### Must have

- [ ] Light and dark theme with a switch, first visit follows the system setting, choice persists, no flash on load
- [ ] Design tokens as CSS custom properties, every value in the CSS comes from a token
- [ ] Data loaded with `fetch` from the mock JSON, with loading, empty and error states
- [ ] Stat cards: left to spend, income, savings rate, all computed from the data
- [ ] Spending donut chart drawn as SVG from the data, with a center total and a legend
- [ ] Donut hover and keyboard focus: other segments fade, center shows category, amount and share, tooltip appears
- [ ] Spending history chart with hover and focus tooltip
- [ ] Period control (Month, Quarter, Year, All) that recalculates every number and chart
- [ ] Recent transactions table with row hover, money formatted with `Intl`, income in green
- [ ] Transactions page with search, category filter and sort
- [ ] Responsive layout: sidebar on desktop, floating bottom nav on mobile, checked at 1440, 900, 390 and 320px
- [ ] Accessible by keyboard, visible focus ring, semantic landmarks, text alternative for each chart, `prefers-reduced-motion` respected
- [ ] Contrast meets WCAG AA in both themes
- [ ] Pure functions covered by tests

### Should have

- [ ] Add transaction dialog with validation, saved in localStorage, dashboard updates
- [ ] Delete a transaction with an undo toast
- [ ] Skeleton loading placeholders instead of a spinner
- [ ] Disabled nav items (Budgets, Goals, Reports, Settings) with a "Soon" label
- [ ] Number count-up and chart draw-in animation, under 400ms, off for reduced motion
- [ ] Focus management in the dialog (trap focus, return it on close, close on Escape)
- [ ] Lighthouse scores of 90 or more in all four categories

### Stretch

- [ ] Budget limit per category with progress rows
- [ ] CSV export of the filtered transactions
- [ ] Plaid Sandbox through a tiny server (secret keys never go in browser code)
- [ ] Keyboard shortcuts (`/` focuses search)
- [ ] Installable as a PWA

### Data shape

The JSON contract lives on the Specs & Handoff page of the Figma file, section 08. Money is a number in dollars and negative for money out. Left to spend, category shares and savings rate are calculated in `selectors.js`, never stored. Describe each shape once with JSDoc `@typedef` (Transaction, Category, Budget); those become TypeScript interfaces in the rebuild.

## Architecture for the React and TypeScript rebuild

Keep state in one place, keep calculations in pure functions, and make every component a function that takes props and returns markup. Then the React version reuses the CSS, the data shape and the selectors unchanged, and only the component layer is rewritten.

| In this vanilla build | In the React and TypeScript rebuild |
| --- | --- |
| `StatCard({ label, value, caption })` returns a DOM element | A `StatCard` function component with typed props |
| `store.js`: one state object, `setState`, `subscribe`, re-render on change | `useState` or `useReducer` plus context |
| `selectors.js` and `format.js`: pure functions | Copied over unchanged, with types added |
| JSDoc `@typedef` for Transaction, Category, Budget | TypeScript `interface` definitions |
| `mock-api.js` returns loading, empty, error, data | A data hook or TanStack Query, same four states |
| Hash router and view functions | React Router and route components |
| Event handlers attached once on the view root (event delegation) | `onClick` props |
| Theme in `data-theme` plus localStorage | A `useTheme` hook, same attribute and tokens |
| `tokens.css`, `components/*.css` | Kept as is, or moved to CSS Modules. Tailwind is an option at this point |

Rules that make the port easy:

- No business logic inside DOM code. If it adds, filters or sorts, it belongs in `selectors.js`.
- Data flows one way: state, then render. Never read the DOM to find out what the state is.
- A component renders from its props only and never reaches into global state itself; views pass data down.
- Name files and functions after the future React component (`donut-chart.js` exports `DonutChart`).
- Build the DOM with small helper functions, not long HTML strings, so props and children stay explicit.
- Add `// @ts-check` at the top of each file and describe parameters with JSDoc. Your editor then shows type errors before you learn TypeScript.

## Portfolio packaging

A reviewer spends a minute on the demo and two on the README, so both need to be ready before you call the project done.

**README, in this order:**

1. One-line description, live link, and a screenshot or short screen recording at the top
2. What it is and why you built it (design to code, vanilla first, React and TypeScript next)
3. Features, with a note that bank data is mocked
4. Tech and decisions: why vanilla, why no Tailwind, why BEM, how theming works
5. How the donut chart is built (a short explanation shows you understand it)
6. Accessibility notes and Lighthouse scores
7. Run it locally in three commands, and how to run the tests
8. What you would do next, and a link to the React and TypeScript rebuild when it exists

**Repo habits:**

- Commit small and often with clear messages, so the history shows how you work
- Pin the repo on your GitHub profile and fill in the description and topics
- Add the Figma link and a side-by-side of design and build
- Keep a `docs/decisions.md` of one-paragraph decisions; it becomes your interview answers

**Be ready to explain in an interview:** how the theme switch avoids a flash on load, how the donut arcs are calculated, why selectors are pure functions, how you would connect a real bank API, and what you would change in the React version.

## Working agreements with Claude Code

- One milestone at a time, each ending in something you can open and a commit.
- You type or at least read every file it creates. If you cannot explain a piece of code, ask for it to be simplified.
- When it suggests a library, a build tool or a pattern not in this plan, it asks first.
- After each milestone, ask it for three interview questions about what it just built and answer them out loud.
- If a decision here turns out wrong, change this doc and `CLAUDE.md` together so they never disagree.

