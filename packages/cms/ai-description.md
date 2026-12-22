### UI Components (`CmsComponentOutlet` & `ComponentStorage`)

- **Render Exclusively via `CmsComponentOutlet`**: All UI components in `@dxtmisha/cms` views and components **MUST** be rendered exclusively through `src/components/CmsComponentOutlet.vue` by their registered `name` (passing runtime/functional props via `:props="{ ... }"` and accessing the underlying component instance or element via `getElement()`).
- **No Direct UI Library or `ComponentStorage` Usage in Components**: Direct imports of UI library components (such as `@dxtmisha/d1`) and direct calls to `ComponentStorage.get(...)` / `ComponentStorage.render(...)` inside `@dxtmisha/cms` Vue components are forbidden; register components in `src/media/components/` and render them via `CmsComponentOutlet`.
- **Keep `cmsComponentBasicList.ts` Pure**: `src/media/components/cmsComponentBasicList.ts` **MUST** always contain only pure, unmodified base UI components (`name` and `component` only, with no `props` overrides).
- **Separate Entry for Appearance Props**: Whenever a component requires modified appearance-related `props` (e.g., `palette`, `primary`, `secondary`, `outline`, `size`, `roundedFull`, etc.), do **NOT** pass those appearance props in CMS component templates and do **NOT** modify `cmsComponentBasicList.ts`. Register a separate entry with its own `name` and `props` in `src/media/components/` (for example, in `src/media/components/cmsComponentAppearanceList.ts`, aggregated in `src/media/components/cmsComponentList.ts`) and reference that `name` in `<CmsComponentOutlet name="..." />`.

### Localization & UI Text (`useTranslateRef`)

- **All UI Texts via `useTranslateRef`**: Every user-visible string in `@dxtmisha/cms` components (headings, descriptions, field labels, button labels, error messages, empty states, ARIA attributes, and defaults) **MUST** be resolved reactively through `useTranslateRef` (or its shorthand `t`) from `@dxtmisha/functional`.
- **No Hardcoded Copy**: Do not hardcode user-visible strings directly in templates, props defaults, or script logic.
- **Strict Key Typing**: Always pass translation key arrays with `as const` (e.g., `useTranslateRef(['cms-auth-title', 'cms-auth-submit'] as const)`) so TypeScript infers exact keys on the returned `ShallowRef`.
- **Dynamic Replacements**: For dynamic or reactive placeholders, load the template key via `useTranslateRef` and format it with `applyTemplate` inside `computed()`.
