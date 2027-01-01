import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f,s}from"./blocks-umuVUz35.js";import{n as o,t as u}from"./storybook-CgyWwr21.js";import{n as l,r,t as d}from"./CmsPasswordResetForm.stories-C0YLPoXN.js";function a(e){let n={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsPasswordResetForm`,description:`CMS password reset form`,story:l}),`
`,m.jsxs(n.p,{children:[`Ready-to-use multi-step CMS password reset form composed strictly through `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` and `,m.jsx(n.code,{children:`ComponentStorage`}),`, delegating state, channel switching, validation, focus handling, and API submission to the `,m.jsx(n.code,{children:`useCmsPasswordResetForm*`}),` composables and `,m.jsx(n.code,{children:`useCmsPasswordReset`}),`.`]}),`
`,m.jsx(n.p,{children:`All UI primitives are resolved dynamically by their registered names so host applications can customize or substitute design-system components without modifying the form implementation.`}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Key Features:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Renders exclusively via `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` with zero direct UI library imports`]}),`
`,m.jsx(n.li,{children:`Supports both Email (opaque token) and SMS (phone and 6-digit OTP code) delivery channels`}),`
`,m.jsxs(n.li,{children:[`Guides users through `,m.jsx(n.code,{children:`request`}),`, `,m.jsx(n.code,{children:`verifySent`}),`, `,m.jsx(n.code,{children:`verifyCode`}),`, `,m.jsx(n.code,{children:`confirm`}),`, and `,m.jsx(n.code,{children:`success`}),` steps with Back, Resend, and direct code entry actions`]}),`
`,m.jsxs(n.li,{children:[`Encapsulates reactive state, validation, focus movement, and submission inside the `,m.jsx(n.code,{children:`useCmsPasswordResetForm*`}),` composables`]}),`
`,m.jsxs(n.li,{children:[`Hides the form and shows `,m.jsx(n.code,{children:`alert-warning`}),` (`,m.jsx(n.code,{children:`role="status"`}),`, `,m.jsx(n.code,{children:`aria-live="polite"`}),`) when the user is already authenticated (`,m.jsx(n.code,{children:`useCmsUser().isUserAuthenticated`}),`)`]}),`
`,m.jsxs(n.li,{children:[`Displays the anti-enumeration confirmation via `,m.jsx(n.code,{children:`alert-info`}),` and the final success notice via `,m.jsx(n.code,{children:`alert-success`}),` (`,m.jsx(n.code,{children:`role="status"`}),`, `,m.jsx(n.code,{children:`aria-live="polite"`}),`)`]}),`
`,m.jsxs(n.li,{children:[`Displays localized error feedback via `,m.jsx(n.code,{children:`alert-error`}),` (`,m.jsx(n.code,{children:`role="alert"`}),`)`]}),`
`,m.jsx(n.li,{children:`Validates password length (minimum 8 characters) and cross-field password confirmation matching`}),`
`,m.jsx(n.li,{children:`Clears sensitive token, code, and password values after successful reset and prevents duplicate requests while loading`}),`
`,m.jsxs(n.li,{children:[`Localizes all visible text and ARIA attributes across 16 languages through `,m.jsx(n.code,{children:`useTranslateRef`})]}),`
`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsx(n.li,{children:`CMS administration panel forgot-password screen`}),`
`,m.jsx(n.li,{children:`Self-service account recovery with email or SMS verification`}),`
`,m.jsx(n.li,{children:`Embedded password reset workflow inside a custom CMS authentication layout`}),`
`]}),`
`,m.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(n.p,{children:[`Register `,m.jsx(n.code,{children:`cmsComponentList`}),` in `,m.jsx(n.code,{children:`ComponentStorage`}),` during application startup and place `,m.jsx(n.code,{children:`CmsPasswordResetForm`}),` inside your page or view.`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { ComponentStorage } from '@dxtmisha/functional'
import { CmsPasswordResetForm, cmsComponentList } from '@dxtmisha/cms'

ComponentStorage.addList(cmsComponentList)
<\/script>

<template>
<CmsPasswordResetForm />
</template>
`,language:`html`}),`
`,m.jsx(n.h2,{id:`events`,children:`Events`}),`
`,m.jsxs(n.p,{children:[`| Event | When it is emitted |
|---|---|
| `,m.jsx(n.code,{children:`success`}),` | The new password has been saved |
| `,m.jsx(n.code,{children:`back`}),` | The user presses Back on the request step or on the success step; the form keeps its current step |`]}),`
`,m.jsx(n.h2,{id:`step-control`,children:`Step Control`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`step`}),` — Forces the displayed step (`,m.jsx(n.code,{children:`request`}),`, `,m.jsx(n.code,{children:`verifySent`}),`, `,m.jsx(n.code,{children:`verifyCode`}),`, `,m.jsx(n.code,{children:`confirm`}),`, `,m.jsx(n.code,{children:`success`}),`). Each change switches the slide; navigation inside the form keeps working afterwards.`]}),`
`]}),`
`,m.jsx(c,{code:`
<template>
<CmsPasswordResetForm step="verifyCode" />
</template>
`,language:`html`}),`
`,m.jsx(n.h2,{id:`subcomponents`,children:`Subcomponents`}),`
`,m.jsxs(n.p,{children:[`The form is decomposed into focused presentational subcomponents in `,m.jsx(n.code,{children:`subcomponents/`}),`, keeping `,m.jsx(n.code,{children:`CmsPasswordResetForm.vue`}),` as a thin orchestrator:`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsPasswordResetFormStepRequest`}),` — Channel switch and email or phone input for requesting reset instructions`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsPasswordResetFormStepVerifySent`}),` — Anti-enumeration notice, email token or SMS 6-digit code input (phone is already known), and Resend link`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsPasswordResetFormStepVerifyCode`}),` — Direct code entry without the sent notice or Resend link: email token or SMS phone and 6-digit code inputs`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsPasswordResetFormStepConfirm`}),` — New password and matching confirmation inputs`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsPasswordResetFormStepSuccess`}),` — Success status banner and Back action (sets `,m.jsx(n.code,{children:`passwordResetFormBack`}),`, which makes the form emit `,m.jsx(n.code,{children:`back`}),`)`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsPasswordResetFormChannel`}),`, `,m.jsx(n.code,{children:`CmsPasswordResetFormNotice`}),`, `,m.jsx(n.code,{children:`CmsPasswordResetFormInputEmail`}),`, `,m.jsx(n.code,{children:`CmsPasswordResetFormInputPhone`}),`, `,m.jsx(n.code,{children:`CmsPasswordResetFormInputToken`}),`, `,m.jsx(n.code,{children:`CmsPasswordResetFormInputCode`}),`, `,m.jsx(n.code,{children:`CmsPasswordResetFormInputPassword`}),`, `,m.jsx(n.code,{children:`CmsPasswordResetFormInputPasswordConfirm`}),`, `,m.jsx(n.code,{children:`CmsPasswordResetFormError`}),`, `,m.jsx(n.code,{children:`CmsPasswordResetFormSubmitButton`}),` — Focused field, channel, notice, error, and submit subcomponents`]}),`
`]}),`
`,m.jsx(n.h2,{id:`registered-ui-components`,children:`Registered UI Components`}),`
`,m.jsxs(n.p,{children:[`The component resolves the following entries from `,m.jsx(n.code,{children:`ComponentStorage`}),` through `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),`:`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`form`}),` — Root form container handling `,m.jsx(n.code,{children:`@submit`}),` and exposing `,m.jsx(n.code,{children:`checkValidity()`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`section`}),` — Outer layout section displaying the title, step-specific description, and vertical spacing`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`segment-control`}),` — Channel switcher between `,m.jsx(n.code,{children:`email`}),` and `,m.jsx(n.code,{children:`sms`}),` on the `,m.jsx(n.code,{children:`request`}),` step`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`motion-axis`}),` — Directional horizontal slide container (`,m.jsx(n.code,{children:`axis: 'x'`}),`, `,m.jsx(n.code,{children:`direction: 'auto'`}),`, `,m.jsx(n.code,{children:`animationHeight: true`}),`) animating transitions across `,m.jsx(n.code,{children:`#request`}),`, `,m.jsx(n.code,{children:`#verifySent`}),`, `,m.jsx(n.code,{children:`#verifyCode`}),`, `,m.jsx(n.code,{children:`#confirm`}),`, and `,m.jsx(n.code,{children:`#success`}),` slots`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`block`}),` — Inner container wrapping the active step input fields`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`input`}),` — Email, email reset token, new password, and confirm password inputs exposing `,m.jsx(n.code,{children:`toFocus()`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`input-phone`}),` — Phone number input for SMS delivery exposing `,m.jsx(n.code,{children:`toFocus()`}),` and emitting `,m.jsx(n.code,{children:`update:e164`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`input-code`}),` — 6-digit OTP verification code input for SMS delivery exposing `,m.jsx(n.code,{children:`toFocus()`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`alert-info`}),` — Information banner for accepted reset requests (`,m.jsx(n.code,{children:`palette: 'blue'`}),` in `,m.jsx(n.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`alert-success`}),` — Status banner for completed resets (`,m.jsx(n.code,{children:`palette: 'green'`}),` in `,m.jsx(n.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`alert-error`}),` — Error banner rendered when validation mismatch or request failure occurs (`,m.jsx(n.code,{children:`palette: 'red'`}),` in `,m.jsx(n.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`alert-warning`}),` — Warning banner rendered instead of the form when the user is already authenticated (`,m.jsx(n.code,{children:`palette: 'amber'`}),` in `,m.jsx(n.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`button`}),` — Primary submit button that shows `,m.jsx(n.code,{children:`loading`}),` during request execution and stays enabled`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`button-outline`}),` — Back button of the success step (`,m.jsx(n.code,{children:`outline: true`}),` in `,m.jsx(n.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`link`}),` — I already have a token or code and Resend links, and the Back link above the title on `,m.jsx(n.code,{children:`request`}),`, `,m.jsx(n.code,{children:`verify`}),`, and `,m.jsx(n.code,{children:`confirm`})]}),`
`]}),`
`,m.jsx(n.h2,{id:`step-flow-and-validation`,children:`Step Flow and Validation`}),`
`,m.jsxs(n.p,{children:[`Submitting the form (the `,m.jsx(n.code,{children:`type="submit"`}),` button or Enter in a field) calls `,m.jsx(n.code,{children:`submitPasswordResetForm()`}),` from `,m.jsx(n.code,{children:`useCmsPasswordResetFormSubmit`}),`, which runs the composable of the active step (`,m.jsx(n.code,{children:`submitPasswordResetFormStepRequest()`}),`, `,m.jsx(n.code,{children:`submitPasswordResetFormStepVerify()`}),`, or `,m.jsx(n.code,{children:`submitPasswordResetFormStepConfirm()`}),`):`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Ignores duplicate submissions and step or channel changes while `,m.jsx(n.code,{children:`passwordResetLoading`}),` from `,m.jsx(n.code,{children:`useCmsPasswordReset()`}),` is `,m.jsx(n.code,{children:`true`})]}),`
`,m.jsxs(n.li,{children:[`On `,m.jsx(n.code,{children:`request`}),`, validates and submits the email or phone number (preferring normalized E.164 format) via `,m.jsx(n.code,{children:`requestPasswordReset`}),` and advances to `,m.jsx(n.code,{children:`verifySent`})]}),`
`,m.jsxs(n.li,{children:[`On `,m.jsx(n.code,{children:`verifySent`}),`, displays the anti-enumeration notice (for SMS with the phone number instead of the phone field) and the Resend link`]}),`
`,m.jsxs(n.li,{children:[`On `,m.jsx(n.code,{children:`verifyCode`}),` (opened via "I already have a token or code"), displays no sent notice or Resend link, and renders the phone input alongside the SMS code input`]}),`
`,m.jsx(n.li,{children:`Entering all 6 digits of the SMS code starts the verification automatically`}),`
`,m.jsxs(n.li,{children:[`After every send, the form enters a single shared 30-second cooldown (`,m.jsx(n.code,{children:`resendAfterMs`}),` from the server): Resend is disabled with a countdown, and submitting on `,m.jsx(n.code,{children:`request`}),` while locked shows the remaining time instead of calling the API`]}),`
`,m.jsxs(n.li,{children:[`On `,m.jsx(n.code,{children:`verifySent`}),` and `,m.jsx(n.code,{children:`verifyCode`}),`, validates the email token or SMS phone and 6-digit code via `,m.jsx(n.code,{children:`verifyPasswordReset`}),` and advances to `,m.jsx(n.code,{children:`confirm`})]}),`
`,m.jsxs(n.li,{children:[`On `,m.jsx(n.code,{children:`confirm`}),`, checks minimum password length (`,m.jsx(n.code,{children:`8`}),` characters) and password confirmation equality before calling `,m.jsx(n.code,{children:`confirmPasswordReset`})]}),`
`,m.jsxs(n.li,{children:[`On confirmation success, refreshes `,m.jsx(n.code,{children:`useCmsUser`}),` via `,m.jsx(n.code,{children:`useCmsPasswordReset`}),`, clears token, code, and password values, and transitions to `,m.jsx(n.code,{children:`success`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`openPasswordResetFormStepVerifyCode()`}),`, `,m.jsx(n.code,{children:`resendPasswordResetFormStepRequest()`}),`, and the Back link provide non-linear navigation`]}),`
`]}),`
`,m.jsx(n.h2,{id:`localization`,children:`Localization`}),`
`,m.jsxs(n.p,{children:[`All user-visible strings and ARIA attributes are loaded reactively via `,m.jsx(n.code,{children:`useTranslateRef`}),` with an `,m.jsx(n.code,{children:`as const`}),` tuple of 30 `,m.jsx(n.code,{children:`cms-password_reset-*`}),` keys synchronized across all 16 dictionaries in `,m.jsx(n.code,{children:`src/media/translate/translate-*.ts`}),`.`]})]})}function p(e={}){let{wrapper:n}={...i(),...e.components};return n?m.jsx(n,{...e,children:m.jsx(a,{...e})}):a(e)}var m;function h(){return(h=e((()=>{m=t(),n(),f(),o(),r()})))()}h();export{p as default};