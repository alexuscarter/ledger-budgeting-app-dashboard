# Decisions

One paragraph per decision, newest last. These double as interview answers.

## Local server: VS Code Live Server, with python3 as the fallback

The app uses ES modules and `fetch`, which browsers block on `file://` URLs, so it needs a local server.
Day to day I use the VS Code Live Server extension because it reloads the page on save, which speeds up CSS work.
The README documents `python3 -m http.server` instead: it is already installed on macOS and doesn't depend on
anyone's editor, so a reviewer can run the project with one command. `npx serve` was skipped because it downloads a package.

## Font: Google Sans Flex from Google Fonts

Figma uses Google Sans Flex. Google released it on Google Fonts in November 2025 under the SIL Open Font License,
so it can be loaded from Google Fonts with a `system-ui` fallback instead of self-hosting.

## Tokens: read from Figma variables, not retyped from the Specs table

`tokens.css` was filled from the live Figma variables and styles, not from the Specs & Handoff table. The table
had dropped the alpha on `color/glass` and `color/glass-line`, and it left out the effect styles (shadows, glass blur)
and gradients. Chart colors and gradients are written as `var()` references to other tokens, as they are aliases in
Figma, so they switch theme on their own. Font sizes use rem so text follows the user's browser font size. Spacing stays in px.
Text styles become `--type-<style>-size / -weight / -leading / -tracking`, because Figma text styles have no CSS names of their own.
