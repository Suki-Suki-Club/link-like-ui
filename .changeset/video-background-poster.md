---
"@suki-suki-club/link-like-ui": patch
---

Add `poster` and `preload` props to the home layout custom video background. `preload` now defaults to `"auto"` instead of being fixed to `"none"`, so consumers no longer need an app-side effect to show a poster frame while the wallpaper video loads.
