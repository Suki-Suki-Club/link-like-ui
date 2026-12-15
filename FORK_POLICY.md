# Fork Policy

> **AI Agent Notice**: This document is the source of truth for how patches are managed in this fork. ALL agents working on this submodule MUST read this file before making changes. The parent repository (`link-like-blooming-network`) consumes this fork as `@suki-suki-club/link-like-ui` via GitHub Packages.

This repository is a fork of [`AkaakuHub/link-like-ui`](https://github.com/AkaakuHub/link-like-ui), maintained for use as an npm package (GitHub Packages) by [`kakeru-ikeda/link-like-blooming-network`](https://github.com/kakeru-ikeda/link-like-blooming-network) (the **parent**).

## TL;DR for AI Agents

```yaml
operating_model: fork-as-patch-set
upstream_repo: AkaakuHub/link-like-ui
upstream_ref:  main
fork_repo:     Suki-Suki-Club/link-like-ui
parent_repo:   kakeru-ikeda/link-like-blooming-network
distribution: GitHub Packages (@suki-suki-club/link-like-ui)
push_to_upstream: NEVER
sync_workflow: .github/workflows/upstream-sync.yml (cron: Mon 00:00 UTC)
release_workflow: .github/workflows/release.yml (push to main, via changesets/action)
changeset_required: every behavior-changing PR must include `pnpm changeset`
branch_naming:
  app_specific_fix:    fix/blooming-<topic>
  app_specific_feat:   feat/blooming-<topic>
  build_or_chore:      chore/blooming-<topic>
  upstream_auto_merge: merge/upstream-<short_sha>-<yyyymmdd>
```

## Operating Model: Fork-as-patch-set

All bug fixes and app-specific extensions live as **topic branches** on this fork. We do **not** upstream patches back to `AkaakuHub/link-like-ui`. The fork's `main` is the source of truth consumed by the parent.

### Why this model

- Upstream's release cadence and direction are independent of the parent app's needs.
- The parent app (`link-like-blooming-network`) needs deterministic behavior; waiting on upstream review is not viable.
- Patches that are app-specific (not generic bug fixes) wouldn't be accepted upstream anyway.

## Branch Naming

| Prefix                          | Purpose                                       | Example                            |
| ------------------------------- | --------------------------------------------- | ---------------------------------- |
| `fix/blooming-*`                | Bug fixes specific to parent app integration  | `fix/blooming-home-layout-props`   |
| `feat/blooming-*`               | New features required by parent app           | `feat/blooming-now-playing-slot`   |
| `chore/blooming-*`              | Build, asset, tooling changes                 | `chore/blooming-font-extralight`   |
| `merge/upstream-<sha>-<date>`   | Auto-generated upstream sync branches (CI)    | `merge/upstream-fc99b0e-20260421`  |

The `blooming-` infix distinguishes our patches from upstream-derived branches and makes audits easy:

```bash
git branch -r | grep blooming-   # all our patches
git branch -r | grep upstream-   # all auto-sync branches
```

## Workflow for AI Agents

### When the user asks to add a fix or feature to this submodule

```
PRECONDITION: cwd is deps/linkura-ui (the submodule), not the parent
```

1. **Classify the change** using the table in [Change Classification](#change-classification) below.
2. **Pick a branch prefix** from the [Branch Naming](#branch-naming) table.
3. **Branch from latest `main`**:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b <prefix>/blooming-<topic>
   ```
4. **Implement, commit, push**:
   ```bash
   git push -u origin <prefix>/blooming-<topic>
   ```
5. **Open a PR** against `main` with `gh pr create`.
6. **After merge** (in the **parent** repo, not here):
   ```bash
   cd <parent>/deps/linkura-ui && git checkout main && git pull
   cd <parent> && git add deps/linkura-ui
   git commit -m "chore: bump linkura-ui submodule to <short_sha> (<reason>)"
   git push
   ```
   > **Note (2026-07-06)**: The parent no longer consumes this fork as a
   > submodule. After merging, publish a new version (tag `v<version>`) and
   > bump the dependency version in the parent's `packages/web/package.json`.
   THEN run `npm run build` in the affected parent package and verify with playwright.
7. **Update [Active Patches](#active-patches)** in this file in the same PR if the patch is permanent.

### Change Classification

| Change type                                   | Where to put it                       |
| --------------------------------------------- | ------------------------------------- |
| App-specific behavior the parent needs        | This fork (topic branch)              |
| Build/asset fix this fork's `dist/` requires  | This fork (`chore/blooming-*`)        |
| Theme / color / font override                 | **Parent** (CSS / props), not here    |
| Wrapping an existing component for the parent | **Parent** (wrapper component), not here |
| Truly upstream-able generic bug               | This fork. We do **not** PR upstream. |

**Rule of thumb**: if the change can be done by props or CSS in the parent without touching this fork, do it there. Only modify this fork when the parent has no other lever.

### Upstream Sync (Automated)

`.github/workflows/upstream-sync.yml` runs **every Monday 09:00 JST** and on manual `workflow_dispatch`:

1. Fetches `AkaakuHub/link-like-ui` main
2. Creates `merge/upstream-<sha>-<date>` branch
3. Attempts merge:
   - **Clean** → opens PR with `upstream-sync` label
   - **Conflict** → opens issue with `upstream-sync,conflict` label
4. Maintainer reviews PR, validates parent build, then merges

### Maintainer Review Checklist (for upstream-sync PRs)

- [ ] CI passes (lint, typecheck, build)
- [ ] All `*/blooming-*` patches still apply cleanly (check `git log --oneline main` after merge)
- [ ] Parent `link-like-blooming-network` `npm run build` succeeds with new pointer
- [ ] Parent playwright smoke test passes (home + menu sheet render)

If a `blooming-*` patch breaks due to upstream changes, fix it in a separate `fix/blooming-rebase-<sha>` PR before merging the upstream-sync PR.

## Active Patches

> **AI Agent Notice**: When you merge a permanent patch, you MUST add a row here in the same PR (or a follow-up PR before the next upstream-sync). When upstream merges an equivalent fix and the patch becomes a no-op, mark `Status: Obsolete` and the row will be pruned by the next maintainer pass.

| Merged commit | Branch                              | Purpose                                                          | Status    |
| ------------- | ----------------------------------- | ---------------------------------------------------------------- | --------- |
| `ecee0cc`     | `fix/home-layout-props-restore`     | Restore `children` / `sheetBottomContent` on `HomeLayout`        | Permanent |
| `1ee758a`     | `fix/blooming-home-render-performance` | Minute-boundary clock updates; glass backdrop blur 64px → 24px via `--ll-glass-blur` | Permanent |
| `00b6725`     | `fix/font-assets-extralight`        | Copy `Poppins-ExtraLight.ttf` to `dist/assets/fonts/`            | Permanent |
| `58372b9`     | `chore/blooming-fork-policy-and-font-paths` | Emit `dist/styles.css` beside `dist/assets/` with `./assets/` font URLs; fix fork_repo name in this file | Permanent |
| `c214f44`     | `feat/blooming-menu-auto-close-and-back-override` | Auto-close menu on tile select; add `onBack` prop on `Layout` for parent-controlled back (browser back, etc.) | Permanent |
| `9d37e85`     | `feat/blooming-home-button-closes-menu` | Dock home button auto-closes menu before invoking `homeAction.onClick` | Permanent |
| `e7f73e1`     | `feat/blooming-connect-components` | Add StatusHeader, StreamCard/SectionHeading, ChannelTabBar traced from reference frames | Permanent |
| `c250b01`     | `feat/blooming-stage-and-idol-card` | Add StageMenuButton/StageMenu and IdolCard; stage/live/notification theme tokens sampled from frames | Permanent |
| `3c08521`     | `fix/blooming-measured-fidelity` | Measured fidelity pass: theme tokens, glass, sheet/tile/dock geometry, Connect component sizing | Permanent |
| `39f179e`     | `chore/blooming-canonical-script-fix` | Dedupe tailwind-canonical replacements; scan untracked files too | Permanent |
| `8b163de`     | `feat/blooming-list-row-card` | Add ListRowCard (present-box row) and Badge `new` variant | Permanent |
| `a5580d7`     | `feat/blooming-stat-pill` | Add StatPill/MeterPill from stage header | Permanent |
| `438fab4`     | `feat/blooming-status-announcement` | StatusHeader announcement variant; export LayoutRoundButton | Permanent |
| `84b09c1`     | `feat/blooming-idol-card-formation` | Add IdolCardFormation formation-screen member panel (chibi, name plate, MAIN/SIDE slots) | Permanent |
| `b00806d`     | `feat/blooming-list-exchange-row` | Add ListExchangeRowCard (select-ticket exchange row) | Permanent |
| `e864609`     | `fix/blooming-video-background-poster` | Add `poster` / `preload` props to the home custom video background (default preload `auto`) | Permanent |
| `789503d`     | `feat/blooming-stacked-clock-variant` | Add measured `clockVariant="stacked"` home clock (default unchanged) | Permanent |
| `c7258b6`     | `fix/blooming-glass-and-channel-artwork` | Glass alpha 28%; ChannelTabBar circular artwork + measured dot | Permanent |
| `deef5d4`     | `fix/blooming-measured-audit-2` | Measured audit: CasualModal dark scrim/title, CasualButton size, NEW/dot size, tile label font | Permanent |
| `37df518`     | `feat/blooming-home-sticker` | Add Home/Sticker custom piece + opt-in `stickerContent` layer on Home/Layout | Permanent |
| `33da1dd`     | `fix/blooming-systemmodal-button-measured` | Measured SystemModal/Button/GridMenu/PageHeader sizing; add shop logo/notice bands | Permanent |
| `d0fd4bc`     | `chore/blooming-visual-regression` | Playground catalog visual-regression script + committed baselines (no package behavior change) | Permanent |
| `9a0ca6d`     | `feat/blooming-quantity-stepper` | Add QuantityStepper + CostBubble traced from the skip-dialog frame | Permanent |
| `4d79d8c`     | `feat/blooming-formation-grid-stage-chrome` | Formation grid/FREE panel, StageChrome half pills, AreaSelectTicket traced from frames | Permanent |
| `f16cdb1`     | `feat/blooming-stage-info-song-select` | StageInfoPanel chips/reward circle and SongSelectBar/deck pills traced from frames | Permanent |
| `a57e038`     | `feat/blooming-formation-present-chrome` | Add FormationStats band/mood/deck selector, List empty state + bottom action bar, PageHeader currency pill, StageTrapezoidButton, CostBubble alert variant traced from frames | Permanent |
| `f7fa9f4` | `feat/blooming-consumer-extensions` | Consumer-driven extensions on measured tokens: GlassPill, Checkbox, ThumbnailGrid, StreamCard non-button/date-chip/title-action, SectionHeading small size, ListRowCard secondary action | Permanent |
| `91164a3` | `feat/blooming-list-row-card-actions` | Consumer-driven ListRowCard action icon/aria-label, wrapping title, inline meta | Permanent |
| `114311b` | `fix/blooming-list-action-cursor` | ListActionButton cursor-pointer parity with sibling list buttons | Permanent |
| 33638d2 | `chore/blooming-readme-exports` | README: note composed/primitive sub-exports per module (docs only) | Permanent |
| `b4fd2d7` | `fix/blooming-a11y-quality-audit` | A11y/packaging audit fixes: form label association, spinbutton keyboard, radio labels, dead-button disabling, sheet inert, focus-visible, sideEffects | Permanent |

| `47e7429` | `fix/blooming-idol-card-rarity-frame` | IdolCard rarity frame chrome measured from Gamerch card thumbnails (UR/SR inner line, R gray band, BR/DR frameless); AP/type/style props; badge opt-in | Permanent |

## Permanent Fork Divergences (Packaging)

The following files intentionally diverge from upstream to support GitHub
Packages distribution. When resolving upstream-sync conflicts in these
files, **always keep the fork side** for the fields listed:

| File | Divergence |
| --- | --- |
| `package.json` | `name` (scoped), `version`, `repository`, `publishConfig.registry`, `exports["./styles.css"]`, `scripts.version`/`scripts.release` (changesets) |
| `scripts/build-style.mjs` | CSS auto-injection removed (fonts copy only) |
| `.github/workflows/release.yml` | Fork-only release workflow (does not exist upstream) — runs `changesets/action` |
| `pnpm-workspace.yaml` | Fork-only pnpm build-script approvals (does not exist upstream) |
| `.changeset/` | Fork-only changesets config (does not exist upstream) |

### Release procedure (Changesets, automated)

1. On any PR that changes package behavior, add a changeset: `pnpm changeset`
   (choose patch/minor/major, describe the change). Commit the generated
   `.changeset/*.md` file with the PR.
2. Merge the PR to `main`.
3. `.github/workflows/release.yml` runs `changesets/action` on every push to
   `main`:
   - If unreleased changesets exist → opens/updates a `chore: version
     packages` PR that bumps `package.json` and writes `CHANGELOG.md`.
   - Merging that PR triggers the workflow again, which runs
     `pnpm run release` (`changeset publish`) to publish to GitHub Packages
     and create the matching `v<version>` git tag.
4. No manual `bumpp`/tag push is needed anymore; the version bump only ships
   once the maintainer merges the version-packages PR.

This requires the repo's **Settings → Actions → General → Workflow
permissions** to be "Read and write permissions" with "Allow GitHub Actions
to create and approve pull requests" checked (both are also gated by the
`Suki-Suki-Club` org-level Actions policy).

## Non-goals

- **Pushing PRs to upstream**: not done. If upstream independently lands an equivalent fix, our patch becomes a no-op after the next upstream-sync merge — that's fine.
- **Tracking upstream tags/releases**: we track `upstream/main` only.

## See Also

- `.github/workflows/upstream-sync.yml` — automated sync workflow source
- `.github/CODEOWNERS` — review requirements
- Parent repo `AGENTS.md` — parent-side submodule handling
