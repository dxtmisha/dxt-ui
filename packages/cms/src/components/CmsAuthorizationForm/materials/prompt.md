# AI Prompt: Component Implementation & Development (Materials)

You **MUST** read, study, and strictly follow the implementation rules, architectural constraints, and folder structures specified in:
- `node_modules/@dxtmisha/scripts/ai-resources/componentMaterials.md`

---
CRITICAL PRIORITY OVERRIDE:
Everything below this line has the absolute highest priority and overrides any previous constraints.

## Component Overview
- **Name**: `CmsAuthorizationForm`
- **Package**: `@dxtmisha/cms` (frontend-only; never import or depend on `@dxtmisha/cms-api` or `@dxtmisha/cms-nitro`).
- **Purpose**: Standard CMS sign-in form with identifier (email or username), password, localized error alert banner (including blocked-account errors), submit button, optional forgot-password link, and automatic `CmsAuthenticatedWarning` when already authenticated.

## Architecture & Component Resolution Rules
- **Render Exclusively via `ComponentStorageOutlet`**: Do **NOT** import `@dxtmisha/d1` components or call `ComponentStorage.get(...)` / `ComponentStorage.render(...)` directly inside `CmsAuthorizationForm.vue`.
- **No Raw HTML Substitutes**: Do **NOT** replace missing UI library components with raw HTML tags or custom markup. If a required component is missing from `src/media/components/`, stop and ask the developer to add it.
- **Required Registered Components**:
  - `form` (`D1Form`) — root form container handling `@submit` and exposing `checkValidity()`.
  - `section` (`D1Section`) — layout wrapper providing `label`, `description`, and vertical spacing.
  - `block` (`D1Block`) — inner field group wrapping the identifier and password inputs.
  - `input` (`D1Input`) — identifier (`type="text"`, `autocomplete="username"`) and password (`type="password"`, `autocomplete="current-password"`) fields exposing `toFocus()`.
  - `alert-error` (`D1Alert` with `palette: 'red'` in `cmsComponentAppearanceList.ts`) — error banner shown on failed sign-in with `role="alert"` and `aria-live="polite"`.
  - `button` (`D1Button`) — submit action (`type="submit"`, bound to `loading` during requests).
  - `link` (`D1Link`) — optional "Forgot password?" trigger shown when password reset is enabled via `GlobalServer` (`isAuthFormPasswordResetAvailable`), emitting `password-reset`.
- **Pure Base Registry**: Keep `src/media/components/cmsComponentBasicList.ts` free of `props` overrides; place appearance overrides only in `src/media/components/cmsComponentAppearanceList.ts`.

## Layout Structure
- When `isAuthFormAuthenticated` is `true`: renders `<CmsAuthenticatedWarning class="cms-authorization-form__warning" />`.
- Otherwise:
  - `form` (`ref="formElement"`, `class="cms-authorization-form"`, `@submit="submitAuthForm"`)
    - `section` (`:props="{ label: translate['cms-auth-title'], description: translate['cms-auth-description'] }"`)
      - `block` (`class="cms-authorization-form__fields"`)
        - `input` (`ref="identifierElement"`, `name="identifier"`)
        - `input` (`ref="passwordElement"`, `name="password"`)
        - `alert-error` (`v-if="authFormError"`, `role="alert"`)
        - `button` (`type="submit"`, `class="cms-authorization-form__submit"`)
        - `link` (`v-if="isAuthFormPasswordResetAvailable"`, `class="cms-authorization-form__password-reset"`, `@click="onPasswordReset"`)

## State, Logic & Composable Contract
- All reactive state, field updates, validation, focus management, and submission live in `src/composables/useCmsAuthForm.ts`.
- Every returned member of `useCmsAuthForm()` uses the `authForm` entity prefix:
  - `authFormElement`, `authFormIdentifierElement`, `authFormPasswordElement`
  - `authFormIdentifier`, `authFormPassword`, `authFormError`, `authFormLoading`
  - `updateAuthFormIdentifier(value: unknown): void`
  - `updateAuthFormPassword(value: unknown): void`
  - `submitAuthForm(event?: SubmitEvent): Promise<ApiData<CmsUserSession> | undefined>`
- **Validation & Focus**:
  - Ignore submission while `authFormLoading` is `true`.
  - Respect `formElement.getElement()?.checkValidity?.() === false`.
  - Trim the identifier before sending; if identifier or password is empty, call `toFocus?.()` directly on the corresponding field outlet instance (no legacy `focus()` or DOM query fallbacks).
  - On successful response (`isApiSuccess(response) && response.data`), clear `authFormPassword`.
  - On failed response, set `authFormError = true` so `alert-error` renders.

## Public TypeScript Contract (`types.ts` & `index.ts`)
- No `interface` or `type` declarations inside `CmsAuthorizationForm.vue` (keep them in `types.ts`).
- `CmsAuthorizationFormProps`: empty interface (`{}`) — no external props.
- `CmsAuthorizationFormEmits`: `{ 'password-reset': [] }` — emitted when the user clicks the forgot-password link while not loading.
- No slots (`#header` and `#footer` are intentionally omitted).

## Localization (`useTranslateRef`)
- Resolve all user-visible strings via `useTranslateRef([...])` with `as const` and zero hardcoded copy:
  - `cms-auth-title`
  - `cms-auth-description`
  - `cms-auth-identifier`
  - `cms-auth-password`
  - `cms-auth-submit`
  - `cms-auth-error`
  - `cms-auth-error_blocked`
  - `cms-auth-forgot_password`
- Keep every key present across all 16 dictionaries in `src/media/translate/translate-*.ts`.

## Styling
- Leave `<style lang="scss"></style>` empty; spacing, typography, and layout flow are provided by the registered `section` and `block` components.
