# Decisions

One paragraph per decision, newest last. These double as interview answers.

## Local server: python3 http.server

The app uses ES modules and `fetch`, which browsers block on `file://` URLs, so it needs a local server.
`python3 -m http.server` is already installed on macOS, so it adds no dependency. `npx serve` would download a package.

## Font: Google Sans Flex from Google Fonts

Figma uses Google Sans Flex. Google released it on Google Fonts in November 2025 under the SIL Open Font License,
so it can be loaded from Google Fonts with a `system-ui` fallback instead of self-hosting.
