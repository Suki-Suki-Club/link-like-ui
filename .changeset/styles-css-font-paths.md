---
"@suki-suki-club/link-like-ui": patch
---

Emit the stylesheet at `dist/styles.css` (still exported as `@suki-suki-club/link-like-ui/styles.css`) with font URLs rewritten to `./assets/fonts/...`, so bundlers that mishandle parent-directory `url()` references no longer produce doubled `assets/assets/` font paths when vendoring the package.
