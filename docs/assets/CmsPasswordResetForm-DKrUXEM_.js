import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f,s,z as o}from"./blocks-C1quEkYq.js";import{n as a,t as u}from"./storybook-BUGJd5Xg.js";import{n as l,r,t as d}from"./CmsPasswordResetForm.stories-WfRlCeal.js";function i(n){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsPasswordResetForm`,description:`CMS password reset form`,story:l}),`
`,m.jsxs(t.p,{children:[`Ready-to-use multi-step CMS password reset form composed strictly through `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` and `,m.jsx(t.code,{children:`ComponentStorage`}),`, delegating state, channel switching, validation, focus handling, and API submission to the `,m.jsx(t.code,{children:`useCmsPasswordResetForm*`}),` composables and `,m.jsx(t.code,{children:`useCmsPasswordReset`}),`.`]}),`
`,m.jsx(t.p,{children:`All UI primitives are resolved dynamically by their registered names so host applications can customize or substitute design-system components without modifying the form implementation.`}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Key Features:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Renders exclusively via `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` with zero direct UI library imports`]}),`
`,m.jsx(t.li,{children:`Supports both Email (opaque token) and SMS (phone and 6-digit OTP code) delivery channels`}),`
`,m.jsxs(t.li,{children:[`Guides users through `,m.jsx(t.code,{children:`request`}),`, `,m.jsx(t.code,{children:`verifySent`}),`, `,m.jsx(t.code,{children:`verifyCode`}),`, `,m.jsx(t.code,{children:`confirm`}),`, and `,m.jsx(t.code,{children:`success`}),` steps with Back, Resend, and direct code entry actions`]}),`
`,m.jsxs(t.li,{children:[`Encapsulates reactive state, validation, focus movement, and submission inside the `,m.jsx(t.code,{children:`useCmsPasswordResetForm*`}),` composables`]}),`
`,m.jsxs(t.li,{children:[`Hides the form and shows `,m.jsx(t.code,{children:`alert-warning`}),` (`,m.jsx(t.code,{children:`role="status"`}),`, `,m.jsx(t.code,{children:`aria-live="polite"`}),`) when the user is already authenticated (`,m.jsx(t.code,{children:`useCmsUser().isUserAuthenticated`}),`)`]}),`
`,m.jsxs(t.li,{children:[`Displays the anti-enumeration confirmation via `,m.jsx(t.code,{children:`alert-info`}),` and the final success notice via `,m.jsx(t.code,{children:`alert-success`}),` (`,m.jsx(t.code,{children:`role="status"`}),`, `,m.jsx(t.code,{children:`aria-live="polite"`}),`)`]}),`
`,m.jsxs(t.li,{children:[`Displays localized error feedback via `,m.jsx(t.code,{children:`alert-error`}),` (`,m.jsx(t.code,{children:`role="alert"`}),`)`]}),`
`,m.jsx(t.li,{children:`Validates password length (minimum 8 characters) and cross-field password confirmation matching`}),`
`,m.jsx(t.li,{children:`Clears sensitive token, code, and password values after successful reset and prevents duplicate requests while loading`}),`
`,m.jsxs(t.li,{children:[`Localizes all visible text and ARIA attributes across 16 languages through `,m.jsx(t.code,{children:`useTranslateRef`})]}),`
`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsx(t.li,{children:`CMS administration panel forgot-password screen`}),`
`,m.jsx(t.li,{children:`Self-service account recovery with email or SMS verification`}),`
`,m.jsx(t.li,{children:`Embedded password reset workflow inside a custom CMS authentication layout`}),`
`]}),`
`,m.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(t.p,{children:[`Register `,m.jsx(t.code,{children:`cmsComponentList`}),` in `,m.jsx(t.code,{children:`ComponentStorage`}),` during application startup and place `,m.jsx(t.code,{children:`CmsPasswordResetForm`}),` inside your page or view.`]}),`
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
`,m.jsx(t.h2,{id:`events`,children:`Events`}),`
`,m.jsxs(t.p,{children:[`| Event | When it is emitted |
|---|---|
| `,m.jsx(t.code,{children:`success`}),` | The new password has been saved |
| `,m.jsx(t.code,{children:`back`}),` | The user presses Back on the request step or on the success step; the form keeps its current step |`]}),`
`,m.jsx(t.h2,{id:`step-control`,children:`Step Control`}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`step`}),` — Forces the displayed step (`,m.jsx(t.code,{children:`request`}),`, `,m.jsx(t.code,{children:`verifySent`}),`, `,m.jsx(t.code,{children:`verifyCode`}),`, `,m.jsx(t.code,{children:`confirm`}),`, `,m.jsx(t.code,{children:`success`}),`). Each change switches the slide; navigation inside the form keeps working afterwards.`]}),`
`]}),`
`,m.jsx(c,{code:`
<template>
<CmsPasswordResetForm step="verifyCode" />
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`subcomponents`,children:`Subcomponents`}),`
`,m.jsxs(t.p,{children:[`The form is decomposed into focused presentational subcomponents in `,m.jsx(t.code,{children:`subcomponents/`}),`, keeping `,m.jsx(t.code,{children:`CmsPasswordResetForm.vue`}),` as a thin orchestrator:`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsPasswordResetFormStepRequest`}),` — Channel switch and email or phone input for requesting reset instructions`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsPasswordResetFormStepVerifySent`}),` — Anti-enumeration notice, email token or SMS 6-digit code input (phone is already known), and Resend link`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsPasswordResetFormStepVerifyCode`}),` — Direct code entry without the sent notice or Resend link: email token or SMS phone and 6-digit code inputs`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsPasswordResetFormStepConfirm`}),` — New password and matching confirmation inputs`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsPasswordResetFormStepSuccess`}),` — Success status banner and Back action (sets `,m.jsx(t.code,{children:`passwordResetFormBack`}),`, which makes the form emit `,m.jsx(t.code,{children:`back`}),`)`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsPasswordResetFormChannel`}),`, `,m.jsx(t.code,{children:`CmsPasswordResetFormNotice`}),`, `,m.jsx(t.code,{children:`CmsPasswordResetFormInputEmail`}),`, `,m.jsx(t.code,{children:`CmsPasswordResetFormInputPhone`}),`, `,m.jsx(t.code,{children:`CmsPasswordResetFormInputToken`}),`, `,m.jsx(t.code,{children:`CmsPasswordResetFormInputCode`}),`, `,m.jsx(t.code,{children:`CmsPasswordResetFormInputPassword`}),`, `,m.jsx(t.code,{children:`CmsPasswordResetFormInputPasswordConfirm`}),`, `,m.jsx(t.code,{children:`CmsPasswordResetFormError`}),`, `,m.jsx(t.code,{children:`CmsPasswordResetFormSubmitButton`}),` — Focused field, channel, notice, error, and submit subcomponents`]}),`
`]}),`
`,m.jsx(t.h2,{id:`registered-ui-components`,children:`Registered UI Components`}),`
`,m.jsxs(t.p,{children:[`The component resolves the following entries from `,m.jsx(t.code,{children:`ComponentStorage`}),` through `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),`:`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`form`}),` — Root form container handling `,m.jsx(t.code,{children:`@submit`}),` and exposing `,m.jsx(t.code,{children:`checkValidity()`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`section`}),` — Outer layout section displaying the title, step-specific description, and vertical spacing`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`segment-control`}),` — Channel switcher between `,m.jsx(t.code,{children:`email`}),` and `,m.jsx(t.code,{children:`sms`}),` on the `,m.jsx(t.code,{children:`request`}),` step`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`motion-axis`}),` — Directional horizontal slide container (`,m.jsx(t.code,{children:`axis: 'x'`}),`, `,m.jsx(t.code,{children:`direction: 'auto'`}),`, `,m.jsx(t.code,{children:`animationHeight: true`}),`) animating transitions across `,m.jsx(t.code,{children:`#request`}),`, `,m.jsx(t.code,{children:`#verifySent`}),`, `,m.jsx(t.code,{children:`#verifyCode`}),`, `,m.jsx(t.code,{children:`#confirm`}),`, and `,m.jsx(t.code,{children:`#success`}),` slots`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`block`}),` — Inner container wrapping the active step input fields`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`input`}),` — Email, email reset token, new password, and confirm password inputs exposing `,m.jsx(t.code,{children:`toFocus()`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`input-phone`}),` — Phone number input for SMS delivery exposing `,m.jsx(t.code,{children:`toFocus()`}),` and emitting `,m.jsx(t.code,{children:`update:e164`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`input-code`}),` — 6-digit OTP verification code input for SMS delivery exposing `,m.jsx(t.code,{children:`toFocus()`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`alert-info`}),` — Information banner for accepted reset requests (`,m.jsx(t.code,{children:`palette: 'blue'`}),` in `,m.jsx(t.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`alert-success`}),` — Status banner for completed resets (`,m.jsx(t.code,{children:`palette: 'green'`}),` in `,m.jsx(t.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`alert-error`}),` — Error banner rendered when validation mismatch or request failure occurs (`,m.jsx(t.code,{children:`palette: 'red'`}),` in `,m.jsx(t.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`alert-warning`}),` — Warning banner rendered instead of the form when the user is already authenticated (`,m.jsx(t.code,{children:`palette: 'amber'`}),` in `,m.jsx(t.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`button`}),` — Primary submit button that shows `,m.jsx(t.code,{children:`loading`}),` during request execution and stays enabled`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`button-outline`}),` — Back button of the success step (`,m.jsx(t.code,{children:`outline: true`}),` in `,m.jsx(t.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`link`}),` — I already have a token or code and Resend links, and the Back link above the title on `,m.jsx(t.code,{children:`request`}),`, `,m.jsx(t.code,{children:`verify`}),`, and `,m.jsx(t.code,{children:`confirm`})]}),`
`]}),`
`,m.jsx(t.h2,{id:`step-flow-and-validation`,children:`Step Flow and Validation`}),`
`,m.jsxs(t.p,{children:[`Submitting the form (the `,m.jsx(t.code,{children:`type="submit"`}),` button or Enter in a field) calls `,m.jsx(t.code,{children:`submitPasswordResetForm()`}),` from `,m.jsx(t.code,{children:`useCmsPasswordResetFormSubmit`}),`, which runs the composable of the active step (`,m.jsx(t.code,{children:`submitPasswordResetFormStepRequest()`}),`, `,m.jsx(t.code,{children:`submitPasswordResetFormStepVerify()`}),`, or `,m.jsx(t.code,{children:`submitPasswordResetFormStepConfirm()`}),`):`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Ignores duplicate submissions and step or channel changes while `,m.jsx(t.code,{children:`passwordResetLoading`}),` from `,m.jsx(t.code,{children:`useCmsPasswordReset()`}),` is `,m.jsx(t.code,{children:`true`})]}),`
`,m.jsxs(t.li,{children:[`On `,m.jsx(t.code,{children:`request`}),`, validates and submits the email or phone number (preferring normalized E.164 format) via `,m.jsx(t.code,{children:`requestPasswordReset`}),` and advances to `,m.jsx(t.code,{children:`verifySent`})]}),`
`,m.jsxs(t.li,{children:[`On `,m.jsx(t.code,{children:`verifySent`}),`, displays the anti-enumeration notice (for SMS with the phone number instead of the phone field) and the Resend link`]}),`
`,m.jsxs(t.li,{children:[`On `,m.jsx(t.code,{children:`verifyCode`}),` (opened via "I already have a token or code"), displays no sent notice or Resend link, and renders the phone input alongside the SMS code input`]}),`
`,m.jsx(t.li,{children:`Entering all 6 digits of the SMS code starts the verification automatically`}),`
`,m.jsxs(t.li,{children:[`After every send, the form enters a single shared 30-second cooldown (`,m.jsx(t.code,{children:`resendAfterMs`}),` from the server): Resend is disabled with a countdown, and submitting on `,m.jsx(t.code,{children:`request`}),` while locked shows the remaining time instead of calling the API`]}),`
`,m.jsxs(t.li,{children:[`On `,m.jsx(t.code,{children:`verifySent`}),` and `,m.jsx(t.code,{children:`verifyCode`}),`, validates the email token or SMS phone and 6-digit code via `,m.jsx(t.code,{children:`verifyPasswordReset`}),` and advances to `,m.jsx(t.code,{children:`confirm`})]}),`
`,m.jsxs(t.li,{children:[`On `,m.jsx(t.code,{children:`confirm`}),`, checks minimum password length (`,m.jsx(t.code,{children:`8`}),` characters) and password confirmation equality before calling `,m.jsx(t.code,{children:`confirmPasswordReset`})]}),`
`,m.jsxs(t.li,{children:[`On confirmation success, refreshes `,m.jsx(t.code,{children:`useCmsUser`}),` via `,m.jsx(t.code,{children:`useCmsPasswordReset`}),`, clears token, code, and password values, and transitions to `,m.jsx(t.code,{children:`success`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`openPasswordResetFormStepVerifyCode()`}),`, `,m.jsx(t.code,{children:`resendPasswordResetFormStepRequest()`}),`, and the Back link provide non-linear navigation`]}),`
`]}),`
`,m.jsx(t.h2,{id:`localization`,children:`Localization`}),`
`,m.jsxs(t.p,{children:[`All user-visible strings and ARIA attributes are loaded reactively via `,m.jsx(t.code,{children:`useTranslateRef`}),` with an `,m.jsx(t.code,{children:`as const`}),` tuple of 30 `,m.jsx(t.code,{children:`cms-password_reset-*`}),` keys synchronized across all 16 dictionaries in `,m.jsx(t.code,{children:`src/media/translate/translate-*.ts`}),`.`]})]})}function p(n={}){let{wrapper:t}={...o(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(i,{...n})}):i(n)}var m;function h(){return(h=n((()=>{m=e(),t(),f(),a(),r()})))()}h();export{p as default};