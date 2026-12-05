# Ledger

A budgeting dashboard built in plain HTML, CSS and JavaScript from a Figma design system. Bank data is mocked.

> Work in progress. Live demo, screenshots and full write-up coming at v1.0.

## Why

A design-to-code portfolio project: vanilla first to show the fundamentals, with a React and TypeScript rebuild to follow.

## Decisions

### Reduced motion is a token, not a rule

Every transition uses `var(--motion-duration)`. When the user turns on reduced motion, `tokens.css` sets
`--motion-duration: 0ms`, which turns motion off everywhere at once. A `transition: none` rule would not work as well:
the CSS uses cascade layers, and a rule in the `base` layer loses to transitions written in the `components` layer.
A token change reaches every layer, because each component reads the same variable.

## Run it locally

```bash
git clone <repo-url>
cd ledger-app-dashboard
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Tests

```bash
node --test
```

## Design

Figma: https://www.figma.com/design/hM4NlOJXwUjRUhwWxF2U7d
