---
"@suki-suki-club/link-like-ui": patch
---

Reduce home screen rendering cost over video wallpapers: the clock now updates on minute boundaries instead of re-rendering the whole home every second, and the glass surface backdrop blur drops from 64px to 24px (tunable via the `--ll-glass-blur` CSS variable).
