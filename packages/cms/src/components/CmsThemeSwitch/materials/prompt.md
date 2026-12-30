# AI Prompt: Component Implementation & Development (Materials)

You **MUST** read, study, and strictly follow the implementation rules, architectural constraints, and folder structures specified in:
- `node_modules/@dxtmisha/scripts/ai-resources/componentMaterials.md`

---
CRITICAL PRIORITY OVERRIDE:
Everything below this line has the absolute highest priority and overrides any previous constraints.

## Component Overview
- **Name**: `CmsThemeSwitch`
- **Package**: `@dxtmisha/cms` (frontend-only; never import or depend on `@dxtmisha/cms-api` or `@dxtmisha/cms-nitro`).
- **Purpose**: Compact three-mode CMS color theme switcher (`auto`, `light`, `dark`) designed for profile menus and user settings panels.

## Architecture & Component Resolution Rules
- **Render Exclusively via `ComponentStorageOutlet`**: Do **NOT** import `@dxtmisha/d1` components directly inside `CmsThemeSwitch.vue`.
- **Required Registered Components**:
  - `cell-compact` (`cell` with `padding: 'none'` in `cmsComponentAppearanceList.ts`) — row layout with localized theme label and `#trailing` slot, rendered only when `isThemeAvailable` (`CmsGlobalKey.themeSwitch`) is `true`.
  - `segment-control-icon` (`segment-control` with `itemAttrs: { adaptive: 'iconAlways' }` in `cmsComponentAppearanceList.ts`) — compact icon-only segmented control switching between `auto`, `light`, and `dark`, resolving icons via `CmsIcon.get('theme-auto' | 'theme-light' | 'theme-dark')`.
- **State & Composable (`useCmsTheme`)**:
  - Persists the selected `CmsTheme` (`auto` | `light` | `dark`) via SSR-safe `useStorageRef('cms-theme', CmsTheme.auto)` inside `executeUseLocal`.
  - Uses `useMountedRef()` in `CmsThemeSwitch.vue` to match the SSR default (`CmsTheme.auto`) until client mount, preventing hydration mismatches.
  - Listens to `window.matchMedia('(prefers-color-scheme: dark)')` when in `auto` mode and cleans up via `onScopeDispose`.
  - Applies the dark theme CSS class resolved via `getCmsThemeDarkClass()` (`CmsGlobalKey.themeDarkClass` or `${design}-dark`) on `document.documentElement` inside `isDomRuntime()` guards.

## Public TypeScript Contract (`types.ts` & `index.ts`)
- No `interface` or `type` declarations inside `CmsThemeSwitch.vue` (keep them in `types.ts`).
- `CmsThemeSwitchProps`: `{ disabled?: boolean }`.
- `CmsThemeSwitchEmits`: `{ change: [theme: CmsTheme] }`.
- `CmsThemeSwitchSlots`: empty interface (`{}`) — no slots.

## Localization (`useTranslateRef`)
- Resolve all labels and `aria-label` via `useTranslateRef(['cms-theme-aria', 'cms-theme-auto', 'cms-theme-light', 'cms-theme-dark'] as const)` across all 16 dictionaries in `src/media/translate/translate-*.ts`.

## Styling
- Leave `<style lang="scss"></style>` empty; visual styling and spacing are provided by the registered `segment-control` component.
