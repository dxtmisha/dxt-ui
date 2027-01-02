# CmsNavigation

## Purpose
Side navigation component for `@dxtmisha/cms` combining a responsive mobile sidebar drawer (`sidebar-navigation`) with a desktop full/compact navigation panel (`navigation-panel`), whose top and bottom lists are reactively built from active global `Registry` sections.

## Behavior & Architecture
- **UI Composition**:
  - Renders strictly through `ComponentStorageOutlet` with zero direct `@dxtmisha/d1` imports:
    - Outer `sidebar-navigation` (`D1Sidebar` with `adaptive: 'staticMd'` in `cmsComponentAppearanceList.ts`) manages mobile drawer open/close state.
    - Inner `navigation-panel` (`D1NavigationPanel` in `cmsComponentBasicList.ts`) renders top/bottom lists with `tag: 'nav'`.
  - Declares no public props, emits, slots, or exposed methods (`CmsNavigationProps = {}`, `CmsNavigationEmits = {}`, `CmsNavigationSlots = {}`); all state is managed externally via `useCmsNavigation()` and `useCmsSections()`.
- **State Management (`useCmsNavigation`)**:
  - Request-isolated singleton (`executeUseLocal`) owning `navigationSelected: Ref<string | undefined>`, `navigationCompact: Ref<boolean>`, `navigationOpen: Ref<boolean>`, `resetNavigation()`, `toggleNavigationCompact(value?: unknown)`, and `toggleNavigationOpen(value?: unknown)`.
  - The section of the opened route is highlighted, also after a direct visit; a nested page belongs to the section of its closest parent route (`route.matched`).
  - Clicking any menu item calls `toggleNavigationOpen(false)` to auto-close the mobile drawer.
  - `@update:open` and `@update:compact` bind directly to `toggleNavigationOpen` and `toggleNavigationCompact`.
- **Registry Sections (`useCmsSections`)**:
  - Request-isolated singleton (`executeUseLocal`) reading active `Registry` entries via `RegistryRef.getByGroup(...)` for `CmsNavigationGroup.top` (`'cms:navigation-top'`) and `CmsNavigationGroup.bottom` (`'cms:navigation-bottom'`).
  - Preserves descending priority order, translates `label` / `labelShort` via `Translate.getSync` inside `computedByLanguage`, resolves logical icons via `CmsIcon.get(...)`, strips router-only keys (`path`, `name`, `component`, `redirect`, `meta`, `children`) from UI items, and binds `onClick` to execute `Registry.execute(entry.id)` when `entry.execute` is defined.
  - Also exposes `sectionsRoutes` (`ComputedRef<RouteRecordRaw[]>`) for `initCmsRouter` (excluding entries with `href` or `execute`).
- **Pure Base Registry**: Keep `src/media/components/cmsComponentBasicList.ts` free of `props` overrides; place appearance overrides (`sidebar-navigation`) only in `src/media/components/cmsComponentAppearanceList.ts`.
