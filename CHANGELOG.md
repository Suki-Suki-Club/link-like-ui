# @suki-suki-club/link-like-ui

## 0.19.0

### Minor Changes

- [#71](https://github.com/Suki-Suki-Club/link-like-ui/pull/71) [`d28b0a3`](https://github.com/Suki-Suki-Club/link-like-ui/commit/d28b0a33bc5bdf018dac52996fff24ed4f69df9e) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - IdolCard rarity frame chrome now matches measured original card thumbnails: UR/SR dark band with pale-cyan/gold inner line and corner dots, R flat gray band, BR/DR frameless, 8/11 aspect. The rarity text badge no longer renders by default (pass `rarityLabel` to show it); new `apLabel`/`apColor`/`typeIcon`/`styleLabel` props render the original AP number, type icon and style label.

## 0.18.2

### Patch Changes

- [#68](https://github.com/Suki-Suki-Club/link-like-ui/pull/68) [`5944e39`](https://github.com/Suki-Suki-Club/link-like-ui/commit/5944e39f602ed42054c0011e649bbcce2f8c6079) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Accessibility and packaging fixes from a quality audit, with no visual changes to measured colors or geometry: form labels are now associated with their controls (htmlFor/id, required forwarded, error text wired via aria-describedby/aria-invalid) and form controls show a focus outline; cluster tiles and the dock menu button expose accessible names including notification state; QuantityStepper value is a real keyboard-operable spinbutton (arrows/Home/End); RadioField option labels are real labels instead of extra buttons and group labels are connected via aria-labelledby; handler-less action buttons (StatusHeader, MeterPill, PlayPointPill, SongSelectBar, DeckSelectorPill) render disabled instead of focusable dead buttons, and SongSelectBar no longer exposes a duplicate control; the home menu sheet no longer claims aria-modal and is inert while closed; Tab/ModalTab/Toggle/GridMenuItem/LayoutRoundButton/CasualModal gain focus-visible outlines; progress bars are named; package.json declares sideEffects for CSS only so bundlers can tree-shake entries.

## 0.18.1

### Patch Changes

- [#63](https://github.com/Suki-Suki-Club/link-like-ui/pull/63) [`ff32d9b`](https://github.com/Suki-Suki-Club/link-like-ui/commit/ff32d9be177ea9cbe52906fdd5c951f9613b9c1b) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - ListActionButton now renders cursor-pointer, matching ListExchangeButton/ListBottomButton and the consumer rows it replaced.

## 0.18.0

### Minor Changes

- [#60](https://github.com/Suki-Suki-Club/link-like-ui/pull/60) [`89cbf4b`](https://github.com/Suki-Suki-Club/link-like-ui/commit/89cbf4b439a9f7972498825318e9fdb383722f95) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Consumer-driven ListRowCard extensions on measured tokens (not traced originals): action/secondary-action icon nodes and aria-labels (icon-only actions allowed), `titleWrap` for wrapping instead of truncating titles, and `metaVariant="inline"` plain in-row meta next to the measured pill, plus `density="compact"` p-3/gap-3 rows. Adds `ListRowMetaInline` and `ListRowTitle` `wrap` prop. Defaults unchanged.

## 0.17.0

### Minor Changes

- [#57](https://github.com/Suki-Suki-Club/link-like-ui/pull/57) [`a17c0ad`](https://github.com/Suki-Suki-Club/link-like-ui/commit/a17c0adf681649a0880248e4500c6870ed4daf7e) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add consumer-driven extensions built on measured tokens (not traced
  originals): GlassPill (pill/chip on the measured glass surface),
  Checkbox/CheckboxField (native input), and ThumbnailGrid (selectable
  3:4 thumbnail picker). StreamCard gains a non-button thumbnail variant
  (`interactive={false}`), a glass date chip (`dateLabel`), and a
  title-action slot; SectionHeading gains a small size and badge slot;
  ListRowCard gains a secondary action slot, optional icon/description,
  a raw leading slot, and ReactNode title/description.

## 0.16.0

### Minor Changes

- [#54](https://github.com/Suki-Suki-Club/link-like-ui/pull/54) [`5aad8ca`](https://github.com/Suki-Suki-Club/link-like-ui/commit/5aad8ca196b51740f92473618a67d82181042a6d) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add formation-screen chrome (FormationStats band with stacked style/AP bars, mood pills, deck/period/page selector), present-box list empty state and bottom action bar, PageHeader currency pill, stage-menu trapezoid buttons, and the red alert variant of CostBubble, all traced from reference frames.

## 0.15.0

### Minor Changes

- [#51](https://github.com/Suki-Suki-Club/link-like-ui/pull/51) [`1df0880`](https://github.com/Suki-Suki-Club/link-like-ui/commit/1df0880aa6f67033c03b70cb121c639ac1a66323) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add StageInfoPanel (orange label chip, brown dot-meter chip, reward icon circle) and SongSelectBar (empty-state song selector, deck selector pills), traced from the reference stage frames.

## 0.14.0

### Minor Changes

- [#48](https://github.com/Suki-Suki-Club/link-like-ui/pull/48) [`da93234`](https://github.com/Suki-Suki-Club/link-like-ui/commit/da932346ba49c2b6319074cb0914820acfe07976) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add formation grid and FREE panel to IdolCard (with measured panel aspect), StageChrome screen-title and play-point half pills, and AreaSelectTicket, all traced from reference frames.

## 0.13.0

### Minor Changes

- [#45](https://github.com/Suki-Suki-Club/link-like-ui/pull/45) [`4866946`](https://github.com/Suki-Suki-Club/link-like-ui/commit/4866946d377161a7b72fb8b12b28951fa48aa279) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add `System/QuantityStepper` (jump-to-min/max chevrons, minus/plus round buttons, gray value box) and `System/CostBubble` (blue-outlined cost bubble with tail and pink accent value), traced and measured from the reference skip-dialog frame.

## 0.12.0

### Minor Changes

- [#39](https://github.com/Suki-Suki-Club/link-like-ui/pull/39) [`51e7b6c`](https://github.com/Suki-Suki-Club/link-like-ui/commit/51e7b6c53c7e33dff0f8ca8cc9c55a7bdb3c2472) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add `Home/Sticker`: home custom piece (sticker / card piece / data piece) positioned by center coordinates over a clipping layer, with the measured selection frame and corner handles (delete / scale / copy / rotate). `Home/Layout` gains an opt-in `stickerContent` layer above the wallpaper and below the clock, menu, header, and dock; unset keeps the home DOM unchanged.

- [#41](https://github.com/Suki-Suki-Club/link-like-ui/pull/41) [`8fe77e8`](https://github.com/Suki-Suki-Club/link-like-ui/commit/8fe77e84756d13a447eba39e96c66c3347e815c7) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Measured fidelity for system chrome, from note.com modal/shop frames: SystemModal header height, title size, content radius, and heading chip shrink to measured values (heading tone defaults to the measured single-color label); prism band narrows to the measured 0.144 screen-width share in SystemModalHeader and PageHeader. Button radius, text size, dialog width, and disabled state (pale gradient instead of flat gray) match measured dialog buttons. GridMenu gap and tile radius follow the measured picker grids. PageHeader gains the measured shop `PageHeaderLogoBand` and `PageHeaderNoticeBand`.

## 0.11.1

### Patch Changes

- [#36](https://github.com/Suki-Suki-Club/link-like-ui/pull/36) [`ee7bf69`](https://github.com/Suki-Suki-Club/link-like-ui/commit/ee7bf6944f620cdc779e7cae065162942d1e000b) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Measured audit fixes from reference frames: CasualModal overlay is a dark scrim (black 67%, was white 55%) and its title is larger; CasualButton md/lg match the measured 97x34pt dialog buttons; NEW pill and notification dot match measured 30.7x16.3pt / 16.7pt; home tile label font matches the measured ~8.7pt.

## 0.11.0

### Minor Changes

- [#32](https://github.com/Suki-Suki-Club/link-like-ui/pull/32) [`b353abd`](https://github.com/Suki-Suki-Club/link-like-ui/commit/b353abd743cbc39dca09fba4d6198460f9fac102) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add `clockVariant="stacked"` to Layout/HomeScreen: the original custom home clock measured from the official note screenshot (vertical two-digit hours over minutes, narrower block, date wider than the digits). The default clock is unchanged.

### Patch Changes

- [#34](https://github.com/Suki-Suki-Club/link-like-ui/pull/34) [`33be6f9`](https://github.com/Suki-Suki-Club/link-like-ui/commit/33be6f9c0d79d131c2350a574e4e7aae62ef1fcb) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Measured fidelity: glass surface white 22% -> 28% (joint white-alpha/scrim fit on reference frames; sheet radius already matches), and ChannelTabBar artwork is a 36px circle (not a rounded rectangle) with a 4.5px notification dot and no white ring, per Connect frame.

## 0.10.0

### Minor Changes

- [#29](https://github.com/Suki-Suki-Club/link-like-ui/pull/29) [`ff022ce`](https://github.com/Suki-Suki-Club/link-like-ui/commit/ff022ce25b7695f1f86c75ac538fe0ea9f0b1094) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add ListExchangeRowCard, the exchange-shop row traced from the official select-ticket exchange screen: card thumbnail with AP label, blue title, rarity/meta line, status pill, and gradient detail/action buttons.

## 0.9.0

### Minor Changes

- [#27](https://github.com/Suki-Suki-Club/link-like-ui/pull/27) [`b9680c6`](https://github.com/Suki-Suki-Club/link-like-ui/commit/b9680c668a4d179e8b5ada2ef9ea9e5408d6e95b) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add IdolCardFormation, the formation-screen member panel traced from the reference deck screen: member-colored panel with chibi figure, name plate, MAIN/SIDE vertical labels, member symbol, and main/side card slots with AP labels and hatched empty states. Adds ll-card-frame and ll-slot-empty theme tokens.

## 0.8.0

### Minor Changes

- [#25](https://github.com/Suki-Suki-Club/link-like-ui/pull/25) [`995e329`](https://github.com/Suki-Suki-Club/link-like-ui/commit/995e329bd0e9239c2f67c0817e86d8cdc4385a76) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add an announcement variant to StatusHeader (announcement text replaces the Fan Lv. / name pill) and export LayoutRoundButton from Home/Layout for wallpaper overlay buttons such as settings gear.

## 0.7.0

### Minor Changes

- [#22](https://github.com/Suki-Suki-Club/link-like-ui/pull/22) [`31205da`](https://github.com/Suki-Suki-Club/link-like-ui/commit/31205da44a7e7af96633e8b01c453262cc4b3544) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add ListRowCard (present-box style row with circular icon, title, description, meta pill, and action button) and a `new` Badge variant in the measured notification red.

- [#24](https://github.com/Suki-Suki-Club/link-like-ui/pull/24) [`02d1619`](https://github.com/Suki-Suki-Club/link-like-ui/commit/02d16192bf3e67b807c616ea67142308948de5c7) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add StatPill and MeterPill traced from the stage header stat pills, with playground catalog entry.

## 0.6.0

### Minor Changes

- [#16](https://github.com/Suki-Suki-Club/link-like-ui/pull/16) [`1fbef8c`](https://github.com/Suki-Suki-Club/link-like-ui/commit/1fbef8c2c515f0dc66423d779d30753a9daabbb2) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add StatusHeader, StreamCard with SectionHeading, and ChannelTabBar components traced from the original Connect feed and status bar, with playground catalog entries.

- [#18](https://github.com/Suki-Suki-Club/link-like-ui/pull/18) [`f620538`](https://github.com/Suki-Suki-Club/link-like-ui/commit/f620538f1cfb5264c47c0ab80a9b64fe313b7b2b) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add StageMenuButton with StageMenu staircase stack and IdolCard rarity frame, plus stage/live/notification theme tokens sampled from reference frames. Playground catalog entries included.

### Patch Changes

- [#19](https://github.com/Suki-Suki-Club/link-like-ui/pull/19) [`7204522`](https://github.com/Suki-Suki-Club/link-like-ui/commit/7204522da45c51ed6cd9aa46618c79fef22a2484) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Measured fidelity pass from reference frames: system gradient/text/page background tokens sampled from video, glass surface white 36% to 22%, menu sheet width/gap/radius and tile grid gap/label size, dock radius/divider, solid notification dot color, and Connect component sizing (section heading, LIVE badge, channel artwork/dot, status pill, page header).

## 0.5.1

### Patch Changes

- [#13](https://github.com/Suki-Suki-Club/link-like-ui/pull/13) [`4ea65b3`](https://github.com/Suki-Suki-Club/link-like-ui/commit/4ea65b3a551b9755307c7ff5dcf25cd586801587) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Reduce home screen rendering cost over video wallpapers: the clock now updates on minute boundaries instead of re-rendering the whole home every second, and the glass surface backdrop blur drops from 64px to 24px (tunable via the `--ll-glass-blur` CSS variable).

- [#14](https://github.com/Suki-Suki-Club/link-like-ui/pull/14) [`770b8bd`](https://github.com/Suki-Suki-Club/link-like-ui/commit/770b8bdf6c90461e15cb8cfa6317948cf57b72f6) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Emit the stylesheet at `dist/styles.css` (still exported as `@suki-suki-club/link-like-ui/styles.css`) with font URLs rewritten to `./assets/fonts/...`, so bundlers that mishandle parent-directory `url()` references no longer produce doubled `assets/assets/` font paths when vendoring the package.

- [#12](https://github.com/Suki-Suki-Club/link-like-ui/pull/12) [`991672e`](https://github.com/Suki-Suki-Club/link-like-ui/commit/991672e146b0687d580f9ee35293b5e2447a8550) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add `poster` and `preload` props to the home layout custom video background. `preload` now defaults to `"auto"` instead of being fixed to `"none"`, so consumers no longer need an app-side effect to show a poster frame while the wallpaper video loads.

## 0.5.0

### Minor Changes

- [`58e26ac`](https://github.com/Suki-Suki-Club/link-like-ui/commit/58e26ac6c5dac7e25cdc9ca472485b7029cc0542) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add `Home/Dock` as an independently importable entry (`@suki-suki-club/link-like-ui/Home/Dock`, exporting `HomeLayoutDock` and its layout-dock primitives), moved out of `Home/Layout`. Remove the unused `System/FooterPanel` component and its exports.

## 0.4.0

### Minor Changes

- [#9](https://github.com/Suki-Suki-Club/link-like-ui/pull/9) [`5ecb1a8`](https://github.com/Suki-Suki-Club/link-like-ui/commit/5ecb1a8a0e53379ef8d8bb04ed3e59b1c12e9cc5) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add split member names, kana and English spellings, and voice actor metadata to `MEMBERS`.

## 0.3.0

### Minor Changes

- [#6](https://github.com/Suki-Suki-Club/link-like-ui/pull/6) [`eea3e74`](https://github.com/Suki-Suki-Club/link-like-ui/commit/eea3e740bb1cc8ca135ba35365b2f4d4537ee131) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add `Data/Generations`, `Data/Members`, `Data/Units` constants (102〜105 期、メンバー 11 名、ユニット 10 件と期別ロスター) sourced from link-like-blooming-network / link-like-essentials / sukisuki-club-portal.

## 0.2.0

### Minor Changes

- [`8d549d7`](https://github.com/Suki-Suki-Club/link-like-ui/commit/8d549d72de883b3ae05db87de3567020f877c6a4) Thanks [@kakeru-ikeda](https://github.com/kakeru-ikeda)! - Add `CasualButton` and `CasualModal` for the scalloped-corner in-game dialog style (yellow/blue 3D buttons, dashed dividers).

  **Breaking:** `Button`'s `primary` variant is renamed to `gradient`, since it's no longer the only primary-style button — `CasualButton`'s `primary` (blue) now fills that role, alongside its `secondary` (yellow) counterpart. Update any `variant="primary"` usage on `Button` to `variant="gradient"`.

  Also resizes `LoadingOverlay`'s spinner and text to 2/3 of their previous size.
