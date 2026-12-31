# CmsNavigation

## Purpose
Side navigation panel for `@dxtmisha/cms` whose top and bottom menu lists are reactively built from global `Registry` entries filtered by group keys.

## Behavior & Architecture
- **UI Composition**: Renders strictly through `ComponentStorageOutlet` using the registered `'navigation-panel'` component (`D1NavigationPanel` from `cmsComponentBasicList.ts`), keeping the SFC declarative with all logic extracted into `useCmsNavigation`.
- **Registry Integration (`useCmsSections`)**:
  - Reads entries reactively via `RegistryRef.getByGroup(...)` for `CmsNavigationGroup.top` (`'cms:navigation-top'`) and `CmsNavigationGroup.bottom` (`'cms:navigation-bottom'`).
  - Preserves descending priority order defined by `Registry`.
  - Maps `entry.data` fields (`label`, `labelShort`, `icon`, `iconTrailing`, `badge`, `to`, `href`, `disabled`, `divider`, etc.) to `navigation-panel` items, resolving logical icon keys through `CmsIcon.get(...)` and defaulting `label` / `value` to `entry.id`.
  - Invokes `Registry.execute(id)` when an active menu item is clicked (unless `disabled` is true) and re-emits `click` / `clickLite`.
- **Panel Controls & Slots**:
  - Forwards `selected`, `compact`, `adaptive`, `menu`, `disabled`, and `tag` props.
  - Re-emits `update:compact`, `update:modelCompact`, `update:menu`, and `update:modelMenu`.
  - Forwards `header`, `footer`, and dynamic `[menu]` slots to `navigation-panel`.
  - Exposes `openMenu`, `closeMenu`, `toggle`, and `setCompact` via `defineExpose`.
- **Pure Base Registry**: Keep `src/media/components/cmsComponentBasicList.ts` free of `props` overrides; place appearance overrides only in `src/media/components/cmsComponentAppearanceList.ts`.
