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
- **Render Exclusively via `CmsComponentOutlet`**: Do **NOT** import `@dxtmisha/d1` components directly inside `CmsThemeSwitch.vue`.
- **Required Registered Components**:
  - `cell` (`D1Cell` in `cmsComponentBasicList.ts`) — row layout with localized theme label and `#trailing` slot.
  - `segment-control-icon` (`D1SegmentControl` with `itemAttrs: { adaptive: 'iconAlways' }` in `cmsComponentAppearanceList.ts`) — compact icon-only segmented control switching between `auto` (`brightness_auto`), `light` (`light_mode`), and `dark` (`dark_mode`).
- **State & Composable (`useCmsTheme`)**:
  - Persists the selected `CmsTheme` (`auto` | `light` | `dark`) via SSR-safe `useStorageRef('cms-theme', CmsTheme.auto)` inside `executeUseLocal`.
  - Listens to `window.matchMedia('(prefers-color-scheme: dark)')` when in `auto` mode and cleans up via `onScopeDispose`.
  - Applies the `d1-dark` class on `document.documentElement` inside `isDomRuntime()` guards.

## Public TypeScript Contract (`types.ts` & `index.ts`)
- No `interface` or `type` declarations inside `CmsThemeSwitch.vue` (keep them in `types.ts`).
- `CmsThemeSwitchProps`: `{ disabled?: boolean }`.
- `CmsThemeSwitchEmits`: `{ change: [theme: CmsTheme] }`.
- `CmsThemeSwitchSlots`: empty interface (`{}`) — no slots.

## Localization (`useTranslateRef`)
- Resolve all labels and `aria-label` via `useTranslateRef(['cms-theme-aria', 'cms-theme-auto', 'cms-theme-light', 'cms-theme-dark'] as const)` across all 16 dictionaries in `src/media/translate/translate-*.ts`.

## Styling
- Leave `<style lang="scss"></style>` empty; visual styling and spacing are provided by the registered `segment-control` component.
