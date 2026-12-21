### UI Components (`ComponentStorage`)

- **Use `ComponentStorage` Directly**: All UI components in `@dxtmisha/cms` **MUST** be used exclusively through `ComponentStorage` (resolved by name via `ComponentStorage.render(...)` / `ComponentStorage.get(...)` from `src/media/components/cmsComponentList.ts`).
- **No Direct UI Library Imports**: Direct usage of UI library components (such as `@dxtmisha/d1`) inside CMS views/components is forbidden; register them in `src/media/components/` instead.
- **Do Not Use `CmsComponentOutlet`**: Do **NOT** use `CmsComponentOutlet.vue` inside `@dxtmisha/cms` components; render registered components directly via `ComponentStorage`.
- **No Reactivity Wrapper**: Call `ComponentStorage.get(...)` directly without wrapping it in `computed()` or `ref()`.

### Localization & UI Text (`useTranslateRef`)

- **All UI Texts via `useTranslateRef`**: Every user-visible string in `@dxtmisha/cms` components (headings, descriptions, field labels, button labels, error messages, empty states, ARIA attributes, and defaults) **MUST** be resolved reactively through `useTranslateRef` (or its shorthand `t`) from `@dxtmisha/functional`.
- **No Hardcoded Copy**: Do not hardcode user-visible strings directly in templates, props defaults, or script logic.
- **Strict Key Typing**: Always pass translation key arrays with `as const` (e.g., `useTranslateRef(['cms-auth-title', 'cms-auth-submit'] as const)`) so TypeScript infers exact keys on the returned `ShallowRef`.
- **Dynamic Replacements**: For dynamic or reactive placeholders, load the template key via `useTranslateRef` and format it with `applyTemplate` inside `computed()`.
