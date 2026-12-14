# Link-Like UI

A certain UI library that looks like Link-Like-OS.

## Installation

This package is published to GitHub Packages. Configure the scope registry first:

```bash
# .npmrc (project)
@suki-suki-club:registry=https://npm.pkg.github.com
```

GitHub Packages requires authentication even for public packages. Put a token
with `read:packages` scope in your user `~/.npmrc` (do not commit it):

```bash
//npm.pkg.github.com/:_authToken=<YOUR_GITHUB_TOKEN>
```

Then install:

```bash
pnpm add @suki-suki-club/link-like-ui
```

## Usage

Import the stylesheet once (theme tokens + fonts), then import components
per module:

```tsx
import "@suki-suki-club/link-like-ui/styles.css";

import { LoadingOverlay } from "@suki-suki-club/link-like-ui/System/Loading";
import { TabRoot } from "@suki-suki-club/link-like-ui/System/Tab";
import { Button } from "@suki-suki-club/link-like-ui/System/Button";
import { Layout } from "@suki-suki-club/link-like-ui/Home/Layout";

import { MEMBERS } from "@suki-suki-club/link-like-ui/Data/Members";
import { GENERATIONS } from "@suki-suki-club/link-like-ui/Data/Generations";
import { UNITS, UNIT_ROSTERS } from "@suki-suki-club/link-like-ui/Data/Units";
```

## Components

Import per module from `@suki-suki-club/link-like-ui/<Family>/<Component>`.
The playground (`pnpm run play`) catalogs every component with examples.
Each module also exports its composed pieces and primitives (for example
`MeterPill` from `System/StatPill`, `ScreenTitlePill` / `PlayPointPill`
from `System/StageChrome`, `StageLabelChip` / `StageMeterChip` /
`RewardIconCircle` from `System/StageInfoPanel`, `DeckSelectorPill` from
`System/SongSelectBar`, `CheckboxField` from `System/Checkbox`,
`ListActionButton` from `System/List`, `LayoutRoundButton` from
`Home/Layout`); see each module's `index.tsx` for the full export list.

- Home: `Home/Layout` (HomeScreen, menu sheet, banners, tiles;
  `clockVariant="stacked"` for the measured vertical home clock;
  opt-in `stickerContent` layer for home custom pieces), `Home/Dock`,
  `Home/Sticker` (sticker / card piece / data piece with measured
  selection frame and corner handles)
- System: `System/Avatar`, `System/Badge`, `System/Button`, `System/Card`,
  `System/CasualButton`, `System/CasualModal`, `System/ChannelTabBar`,
  `System/Checkbox`, `System/GlassPill`, `System/ThumbnailGrid`
  (consumer-driven extensions on measured tokens, not traced originals),
  `System/Form`, `System/GridMenu`, `System/Icon`,
  `System/IdolCard` (with `IdolCardFormation`, formation grid / FREE panel),
  `System/List` (with `ListRowCard` incl. secondary action slot with
  icon/aria-label, wrapping title and inline meta options
  (consumer-driven extensions),
  `ListExchangeRowCard`, `ListNoticeCard`,
  `ListEmptyState`, `ListBottomActionBar`),
  `System/Loading`, `System/ModalTab`, `System/PageHeader` (with shop
  `PageHeaderLogoBand` / `PageHeaderNoticeBand` / `PageHeaderCurrencyPill`),
  `System/QuantityStepper`, `System/CostBubble` (cost / alert variants),
  `System/FormationStats` (deck selector, stats band, mood pills), `System/Radio`,
  `System/Separator`, `System/Slider`,
  `System/StageMenuButton` (with `StageTrapezoidButton`), `System/StageChrome` (title / play-point half pills), `System/StageInfoPanel` (label / dot-meter chips, reward circle), `System/SongSelectBar` (empty-state song selector, deck pills), `System/AreaSelectTicket`, `System/StatPill`, `System/StatusHeader`, `System/StreamCard`
  (with `SectionHeading` incl. small size; non-button thumbnail +
  date chip variant), `System/SystemModal`, `System/Tab`,
  `System/Table`, `System/TapEffect`, `System/Toggle`
- Data: `Data/Members`, `Data/Generations`, `Data/Units`

## Development

- Install dependencies:

```bash
pnpm install
```

- Run the playground:

```bash
pnpm run play
```

- Build the library:

```bash
pnpm run build
```

- Visual regression check for the playground catalog (headless Chrome via
  DevTools Protocol, no extra dependencies; set `CHROME_PATH` if Chrome is
  not in a standard location). Baselines live in
  `playground/visual-baseline/`; date and animations are frozen, so this is a
  same-machine safety net rather than a cross-platform pixel contract:

```bash
pnpm run visual:check   # compare every catalog page, exit 1 on diff
pnpm run visual:update  # rewrite baselines after an intended visual change
```
