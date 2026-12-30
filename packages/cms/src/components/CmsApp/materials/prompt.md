# AI Prompt: Component Implementation & Development (Materials)

You **MUST** read, study, and strictly follow the implementation rules, architectural constraints, and folder structures specified in:
- `node_modules/@dxtmisha/scripts/ai-resources/componentMaterials.md`

---
CRITICAL PRIORITY OVERRIDE:
Everything below this line has the absolute highest priority and overrides any previous constraints.

## Component Overview
- **Name**: `CmsApp`
- **Package**: `@dxtmisha/cms` (frontend-only; never import or depend on `@dxtmisha/cms-api` or `@dxtmisha/cms-nitro`).
- **Purpose**: Master entry-point component that external host applications mount to run `@dxtmisha/cms`. Checks the current authentication status via `useCmsUser()` and switches between the authenticated workspace (`CmsMainPage` or custom `default` slot) and the sign-in screen (`CmsAuthorizationPage`).

## Architecture & Component Resolution Rules
- **No Direct UI Library Imports**: Do **NOT** import `@dxtmisha/d1` components directly inside `CmsApp.vue`; delegate UI rendering to CMS pages (`CmsMainPage`, `CmsAuthorizationPage`) and registered `ComponentStorageOutlet` components.
- **Pure Base Registry**: Keep `src/media/components/cmsComponentBasicList.ts` free of `props` overrides; place appearance overrides only in `src/media/components/cmsComponentAppearanceList.ts`.

## Behavior & Flow
1. **Initialization**: Calls `useCmsUser().initUser()` on setup to trigger the current session check (`GET /auth/me`).
2. **Authenticated (`isUserAuthenticated === true`)**: Renders the `default` slot when provided, otherwise falls back to `<CmsMainPage />`.
3. **Unauthenticated (`!isUserAuthenticated && !userLoading`)**: Renders `<CmsAuthorizationPage />`.
4. **Initial loading (`!isUserAuthenticated && userLoading`)**: Keeps the `.cms-app` container empty while the initial session check is in flight so `CmsAuthorizationPage` does not flash before auth resolves.

## Public TypeScript Contract (`types.ts` & `index.ts`)
- No `interface` or `type` declarations inside `CmsApp.vue` (keep them in `types.ts`).
- `CmsAppProps`: empty interface (`{}`) — no external props.
- `CmsAppEmits`: empty object type (`{}`) — no custom emits.
- `CmsAppSlots`: `{ default?(props: Record<string, never>): VNode[] }` — optional authenticated workspace content overriding `CmsMainPage`.

## Styling
- Leave `<style lang="scss"></style>` empty; page layout and styling are handled by `CmsMainPage` and `CmsAuthorizationPage`.
