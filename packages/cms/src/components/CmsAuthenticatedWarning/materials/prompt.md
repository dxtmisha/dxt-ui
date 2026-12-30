# AI Prompt: Component Implementation & Development (Materials)

You **MUST** read, study, and strictly follow the implementation rules, architectural constraints, and folder structures specified in:
- `node_modules/@dxtmisha/scripts/ai-resources/componentMaterials.md`

---
CRITICAL PRIORITY OVERRIDE:
Everything below this line has the absolute highest priority and overrides any previous constraints.

## Component Overview
- **Name**: `CmsAuthenticatedWarning`
- **Package**: `@dxtmisha/cms` (frontend-only; never import or depend on `@dxtmisha/cms-api` or `@dxtmisha/cms-nitro`).
- **Purpose**: Reusable CMS warning banner displayed when an already-authenticated user visits a guest-only authentication flow (such as `CmsAuthorizationForm` or `CmsPasswordResetForm`).

## Architecture & Component Resolution Rules
- **Render Exclusively via `ComponentStorageOutlet`**: Do **NOT** import `@dxtmisha/d1` components or call `ComponentStorage.get(...)` / `ComponentStorage.render(...)` directly inside `CmsAuthenticatedWarning.vue`.
- **Required Registered Component**:
  - `alert-warning` (`D1Alert` with `palette: 'amber'` in `cmsComponentAppearanceList.ts`) — warning status banner rendered with `role="status"` and `aria-live="polite"`.
- **Pure Base Registry**: Keep `src/media/components/cmsComponentBasicList.ts` free of `props` overrides; place appearance overrides only in `src/media/components/cmsComponentAppearanceList.ts`.

## Public TypeScript Contract (`types.ts` & `index.ts`)
- No `interface` or `type` declarations inside `CmsAuthenticatedWarning.vue` (keep them in `types.ts`).
- `CmsAuthenticatedWarningProps`: `{ label?: string }` — optional custom warning text overriding the default localized message (`cms-auth-already_authenticated`); empty or omitted values fall back to the translation.
- `CmsAuthenticatedWarningEmits`: empty object type (`{}`) — no custom emits.
- `CmsAuthenticatedWarningSlots`: empty interface (`{}`) — no slots.

## Localization (`useTranslateRef`)
- Resolve the default warning message reactively via `useTranslateRef(['cms-auth-already_authenticated'] as const)` with zero hardcoded copy across all 16 dictionaries in `src/media/translate/translate-*.ts`.

## Accessibility
- Renders with `role="status"` and `aria-live="polite"` so assistive technologies announce the notice non-intrusively.

## Styling
- Leave `<style lang="scss"></style>` empty; visual styling and spacing are provided by the registered `alert-warning` component.
