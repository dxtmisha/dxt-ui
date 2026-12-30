# AI Prompt: Component Implementation & Development (Materials)

You **MUST** read, study, and strictly follow the implementation rules, architectural constraints, and folder structures specified in:
- `node_modules/@dxtmisha/scripts/ai-resources/componentMaterials.md`

---
CRITICAL PRIORITY OVERRIDE:
Everything below this line has the absolute highest priority and overrides any previous constraints.

## Component Overview
- **Name**: `CmsAuthorization`
- **Package**: `@dxtmisha/cms` (frontend-only; never import or depend on `@dxtmisha/cms-api` or `@dxtmisha/cms-nitro`).
- **Purpose**: Combined CMS authentication orchestrator uniting `CmsAuthorizationForm` (sign-in) and `CmsPasswordResetForm` (multi-step password recovery) inside a directional `motion-axis` slide container, with automatic `CmsAuthenticatedWarning` display when already authenticated.

## Architecture & Component Resolution Rules
- **Render Exclusively via `ComponentStorageOutlet` and CMS Components**: Do **NOT** import `@dxtmisha/d1` components directly inside `CmsAuthorization.vue`.
- **Required Registered Components**:
  - `motion-axis` (`D1MotionAxis`) — horizontal slide transition container (`axis: 'x'`, `direction: 'auto'`, `animationHeight: true`) switching between `#authorization` and `#passwordReset`.
  - Plus all components required by `CmsAuthenticatedWarning`, `CmsAuthorizationForm`, and `CmsPasswordResetForm`.
- **Pure Base Registry**: Keep `src/media/components/cmsComponentBasicList.ts` free of `props` overrides; place appearance overrides only in `src/media/components/cmsComponentAppearanceList.ts`.

## Behavior & Flow
1. **Already authenticated (`useCmsUser().isUserAuthenticated === true`)**: Renders `<CmsAuthenticatedWarning class="cms-authorization__warning" />` instead of the forms.
2. **Sign-in (`authorization`)**: Renders `<CmsAuthorizationForm @password-reset="openPasswordReset" />`. Clicking the forgot-password link switches to `passwordReset` and emits `update:mode`.
3. **Password reset (`passwordReset`)**: Renders `<CmsPasswordResetForm @back="openAuthorization" @success="emit('password-reset-success')" />`. Clicking Back on the first or success step slides back to `authorization` and emits `update:mode`.
4. **Global availability**: Reads `CmsGlobalKey.passwordReset`, `CmsGlobalKey.passwordResetEmail`, and `CmsGlobalKey.passwordResetSms` from `GlobalServer` (with `CMS_GLOBAL_DEFAULTS` fallback). When password reset is disabled, forced `mode="passwordReset"` falls back to `authorization`.

## Public TypeScript Contract (`types.ts` & `index.ts`)
- No `interface` or `type` declarations inside `CmsAuthorization.vue` (keep them in `types.ts`).
- `CmsAuthorizationMode`: `authorization = 'authorization'`, `passwordReset = 'passwordReset'`.
- `CmsAuthorizationProps`: `{ mode?: CmsAuthorizationMode }`.
- `CmsAuthorizationEmits`: `{ 'update:mode': [mode: CmsAuthorizationMode], 'password-reset-success': [] }`.
- `CmsAuthorizationSlots`: empty interface (`{}`) — no slots.

## Styling
- Leave `<style lang="scss"></style>` empty; layout, spacing, and transitions are provided by `motion-axis` and the nested CMS components.
