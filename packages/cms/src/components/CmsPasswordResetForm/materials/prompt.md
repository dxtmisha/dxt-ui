# AI Prompt: Component Implementation & Development (Materials)

You **MUST** read, study, and strictly follow the implementation rules, architectural constraints, and folder structures specified in:
- `node_modules/@dxtmisha/scripts/ai-resources/componentMaterials.md`

---
CRITICAL PRIORITY OVERRIDE:
Everything below this line has the absolute highest priority and overrides any previous constraints.

## Component Overview
- **Name**: `CmsPasswordResetForm`
- **Package**: `@dxtmisha/cms` (frontend-only; never import or depend on `@dxtmisha/cms-api` or `@dxtmisha/cms-nitro`).
- **Purpose**: Multi-step CMS password reset form supporting both Email and SMS delivery channels across `request`, `verify`, `confirm`, and `success` steps.

## Architecture & Component Resolution Rules
- **Render Exclusively via `ComponentStorageOutlet`**: Do **NOT** import `@dxtmisha/d1` components or call `ComponentStorage.get(...)` / `ComponentStorage.render(...)` directly inside `CmsPasswordResetForm.vue`.
- **No Raw HTML Substitutes**: Do **NOT** replace missing UI library components with raw HTML tags or custom markup. If a required component is missing from `src/media/components/`, stop and ask the developer to add it.
- **Required Registered Components**:
  - `form` (`D1Form`) — root form container handling `@submit` and exposing `checkValidity()`.
  - `section` (`D1Section`) — layout wrapper providing `label`, `description`, and vertical spacing.
  - `segment-control` (`D1SegmentControl`) — channel switcher between `email` and `sms` on the `request` step.
  - `motion-axis` (`D1MotionAxis`) — directional horizontal slide transition container (`axis: 'x'`, `direction: 'auto'`, `animationHeight: true`) switching between `#request`, `#verify`, `#confirm`, and `#success` slots.
  - `block` (`D1Block`) — field container wrapping active step inputs.
  - `input` (`D1Input`) — email, email reset token, new password, and confirm password fields exposing `toFocus()`.
  - `input-phone` (`D1InputPhone`) — phone input for SMS channel exposing `toFocus()` and emitting `update:e164`.
  - `input-code` (`D1InputCode`) — 6-digit OTP verification code input for SMS channel exposing `toFocus()`.
  - `actions-block` (`D1Actions` with `align: 'block'`, `paddingByIndent: false` in `cmsComponentAppearanceList.ts`) — action bar of all steps: full-width submit button with links below it.
  - `link` (`D1Link`) — "I already have a token or code" and Resend links below the submit button, and the Back link above the section title.
  - `alert-info` (`D1Alert` with `palette: 'blue'` in `cmsComponentAppearanceList.ts`) — anti-enumeration notice (`role="status"`, `aria-live="polite"`).
  - `alert-success` (`D1Alert` with `palette: 'green'` in `cmsComponentAppearanceList.ts`) — final success banner (`role="status"`, `aria-live="polite"`).
  - `alert-error` (`D1Alert` with `palette: 'red'` in `cmsComponentAppearanceList.ts`) — error banner (`role="alert"`, `aria-live="polite"`).
  - `button` (`D1Button`) — primary submit button (`type="submit"`, bound to `loading` only, never `disabled` during requests).
  - `button-outline` (`D1Button` with `outline: true` in `cmsComponentAppearanceList.ts`) — Start over button (`type="button"`).
- **Pure Base Registry**: Keep `src/media/components/cmsComponentBasicList.ts` free of `props` overrides; place appearance overrides only in `src/media/components/cmsComponentAppearanceList.ts`.

## Flow & Steps
- The optional `step` prop forces the displayed step; every change switches the slide, and internal navigation keeps working afterwards.

1. **`request`**: Choose channel (`email` or `sms`), enter email or phone number, submit `requestPasswordReset`, or jump to `verify` via "I already have a token or code".
2. **`verify`**: Displays optional anti-enumeration sent notice, allows Back or Resend (the channel is chosen on `request` only). Email verifies opaque `token`; SMS verifies `phone` + 6-digit `code`. Once a code was sent to the number, the notice with that number (`[phone]`) replaces the phone input. Entering all 6 digits starts the verification automatically. Every send activates a single shared 30-second cooldown (`resendAfterMs`, or `retryAfterMs` on rejection), with a countdown; the server enforces the lock.
3. **`confirm`**: Locked to the verified channel. Requires new password (min 8 chars) and matching confirmation password. Calls `confirmPasswordReset` (which resets `useCmsUser` on success), clears sensitive fields, and transitions to `success`.
4. **`success`**: Displays localized success alert and "Reset another password" button returning to `request`.

## State, Logic & Composable Contract
- All reactive state, step transitions, channel switching, validation, focus management, and submission live in `src/composables/useCmsPasswordResetForm/`: `useCmsPasswordResetForm.ts` (initializes all `useCmsPasswordResetForm*` providers once in the root component), the `useCmsPasswordResetForm*` composables (step, channel, values, elements, errors, and inputs) and the `Request`, `Verify`, and `Confirm` step composables; the shared loading flag is `passwordResetLoading` from `useCmsPasswordReset()`.
- Every returned member of the `useCmsPasswordResetForm*` composables uses the `passwordResetForm` entity prefix (`isPasswordResetForm*`, `<verb>PasswordResetForm*`, `passwordResetForm*`).
- Constants: `CMS_PASSWORD_RESET_SMS_CODE_LENGTH = 6`, `CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH = 8`.
- Guard against duplicate submissions and mid-flight step/channel changes while `passwordResetLoading` (`useCmsPasswordReset()`) is `true`.
- Keep entered email/phone values when switching channels or navigating Back. Clear password fields when leaving `confirm` and clear token, code, and passwords on successful reset.

## Subcomponent Decomposition (`subcomponents/`)
- Keep `CmsPasswordResetForm.vue` as a thin orchestrator (`form`, `section`, `segment-control`, `motion-axis`, `alert-error`, translations, and step switching).
- `subcomponents/CmsPasswordResetFormStepRequest.vue` — Channel switch and email or phone input field.
- `subcomponents/CmsPasswordResetFormStepVerifySent.vue` — Anti-enumeration notice, email token or SMS 6-digit code input, and Resend link.
- `subcomponents/CmsPasswordResetFormStepVerifyCode.vue` — Direct code entry without sent notice or Resend link: email token or SMS phone and 6-digit code inputs.
- `subcomponents/CmsPasswordResetFormStepConfirm.vue` — New password (min 8 chars) and confirmation password fields.
- `subcomponents/CmsPasswordResetFormStepSuccess.vue` — Success alert banner and Back button that sets `passwordResetFormBack`; `CmsPasswordResetForm.vue` watches it and emits `back` without changing the step.
- `subcomponents/CmsPasswordResetFormSubmitButton.vue` — `type="submit"` button of the `request`, `verify`, and `confirm` steps that resolves the label of the active step itself; the form `submit` event (click or Enter) is handled once in `CmsPasswordResetForm.vue` via `useCmsPasswordResetFormSubmit()`.
- `subcomponents/CmsPasswordResetFormChannel.vue`, `CmsPasswordResetFormNotice.vue`, `CmsPasswordResetFormError.vue`, `CmsPasswordResetFormInputEmail.vue`, `CmsPasswordResetFormInputPhone.vue`, `CmsPasswordResetFormInputToken.vue`, `CmsPasswordResetFormInputCode.vue`, `CmsPasswordResetFormInputPassword.vue`, `CmsPasswordResetFormInputPasswordConfirm.vue` — Atomic channel, notice, error, and field subcomponents registered with `useCmsPasswordResetFormElements`.
- Subcomponents read shared state from the `useCmsPasswordResetForm*` composables and resolve their own strings via `useTranslateRef`.

## Public TypeScript Contract (`types.ts` & `index.ts`)
- No `interface` or `type` declarations inside `CmsPasswordResetForm.vue` (keep them in `types.ts`).
- `CmsPasswordResetFormProps`: `{ step?: CmsPasswordResetFormStep }`.
- `CmsPasswordResetFormEmits`: `{ success: [], back: [] }`.
- `CmsPasswordResetFormSlots`: empty interface (`{}`) — no slots.

## Localization (`useTranslateRef`)
- Resolve all user-visible strings and ARIA labels via `useTranslateRef([...])` with `as const` and zero hardcoded copy across all 16 dictionaries in `src/media/translate/translate-*.ts`.
- Format the minimum password length message using `applyTemplate` with the `[min]` placeholder.

## Styling
- Leave `<style lang="scss"></style>` empty; spacing, typography, and layout flow are provided by the registered UI components.
