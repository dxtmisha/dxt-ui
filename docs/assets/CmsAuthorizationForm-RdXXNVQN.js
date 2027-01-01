import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f,s,z as o}from"./blocks-C1quEkYq.js";import{n as a,t as u}from"./storybook-BUGJd5Xg.js";import{n as l,r,t as d}from"./CmsAuthorizationForm.stories-BlAZGDke.js";function i(n){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsAuthorizationForm`,description:`CMS user authorization form`,story:l}),`
`,m.jsxs(t.p,{children:[`Ready-to-use CMS sign-in form composed strictly through `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` and `,m.jsx(t.code,{children:`ComponentStorage`}),`, delegating state, validation, focus handling, and submission to `,m.jsx(t.code,{children:`useCmsAuthForm`}),`.`]}),`
`,m.jsx(t.p,{children:`All UI primitives are resolved dynamically by their registered names so host applications can customize or substitute design-system components without modifying the form implementation.`}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Key Features:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Renders exclusively via `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` with zero direct UI library imports`]}),`
`,m.jsxs(t.li,{children:[`Encapsulates reactive state, validation, error state, and submission inside `,m.jsx(t.code,{children:`useCmsAuthForm`})]}),`
`,m.jsxs(t.li,{children:[`Validates form fields with `,m.jsx(t.code,{children:`checkValidity()`}),` and moves focus to the first empty input via `,m.jsx(t.code,{children:`toFocus()`})]}),`
`,m.jsxs(t.li,{children:[`Displays localized error feedback using the registered `,m.jsx(t.code,{children:`alert-error`}),` component with `,m.jsx(t.code,{children:`role="alert"`})]}),`
`,m.jsxs(t.li,{children:[`Prevents duplicate submissions while authentication is in progress by binding `,m.jsx(t.code,{children:`loading`}),` to the submit button`]}),`
`,m.jsxs(t.li,{children:[`Emits `,m.jsx(t.code,{children:`password-reset`}),` when the user clicks the localized password recovery link below the submit button`]}),`
`,m.jsx(t.li,{children:`Clears the password input automatically after a successful sign-in response`}),`
`,m.jsxs(t.li,{children:[`Localizes all visible text across 16 languages through `,m.jsx(t.code,{children:`useTranslateRef`})]}),`
`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsx(t.li,{children:`CMS administration panel sign-in page`}),`
`,m.jsx(t.li,{children:`Session re-authentication screen`}),`
`,m.jsx(t.li,{children:`Embedded authorization section inside a custom CMS layout`}),`
`]}),`
`,m.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(t.p,{children:[`Register `,m.jsx(t.code,{children:`cmsComponentList`}),` in `,m.jsx(t.code,{children:`ComponentStorage`}),` during application startup and place `,m.jsx(t.code,{children:`CmsAuthorizationForm`}),` inside your page or view.`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { ComponentStorage } from '@dxtmisha/functional'
import { CmsAuthorizationForm, cmsComponentList } from '@dxtmisha/cms'

ComponentStorage.addList(cmsComponentList)
<\/script>

<template>
<CmsAuthorizationForm />
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`registered-ui-components`,children:`Registered UI Components`}),`
`,m.jsxs(t.p,{children:[`The component resolves the following entries from `,m.jsx(t.code,{children:`ComponentStorage`}),` through `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),`:`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`form`}),` — Root form container handling `,m.jsx(t.code,{children:`@submit`}),` and exposing `,m.jsx(t.code,{children:`checkValidity()`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`section`}),` — Outer layout section displaying the title (`,m.jsx(t.code,{children:`label`}),`), description (`,m.jsx(t.code,{children:`description`}),`), and vertical spacing`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`block`}),` — Inner group wrapping the identifier and password input fields`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`input`}),` — Text (`,m.jsx(t.code,{children:`identifier`}),`, `,m.jsx(t.code,{children:`autocomplete="username"`}),`) and password (`,m.jsx(t.code,{children:`password`}),`, `,m.jsx(t.code,{children:`autocomplete="current-password"`}),`) inputs exposing `,m.jsx(t.code,{children:`toFocus()`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`alert-error`}),` — Error banner rendered when `,m.jsx(t.code,{children:`authFormError`}),` is `,m.jsx(t.code,{children:`true`}),` (configured with `,m.jsx(t.code,{children:`palette: 'red'`}),` in `,m.jsx(t.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`button`}),` — Primary submit button bound to `,m.jsx(t.code,{children:`loading`}),` during request execution`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`link`}),` — Password recovery link below the submit button emitting `,m.jsx(t.code,{children:`password-reset`})]}),`
`]}),`
`,m.jsx(t.h2,{id:`events`,children:`Events`}),`
`,m.jsxs(t.p,{children:[`| Event | When it is emitted |
|---|---|
| `,m.jsx(t.code,{children:`password-reset`}),` | The user clicks the forgot-password link while no sign-in request is running |`]}),`
`,m.jsx(t.h2,{id:`localization`,children:`Localization`}),`
`,m.jsxs(t.p,{children:[`All user-visible strings are loaded reactively via `,m.jsx(t.code,{children:`useTranslateRef`}),` with an `,m.jsx(t.code,{children:`as const`}),` key tuple:`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-auth-title`}),` — Section heading label`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-auth-description`}),` — Supporting description below the heading`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-auth-identifier`}),` — Email or username input label`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-auth-password`}),` — Password input label`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-auth-submit`}),` — Submit button label`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-auth-error`}),` — Alert message shown after a failed sign-in attempt`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-auth-forgot_password`}),` — Password recovery link label below the submit button`]}),`
`]}),`
`,m.jsx(t.h2,{id:`validation-and-submission-flow`,children:`Validation and Submission Flow`}),`
`,m.jsxs(t.p,{children:[`Submitting the form calls `,m.jsx(t.code,{children:`submitAuthForm()`}),` from `,m.jsx(t.code,{children:`useCmsAuthForm`}),`:`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Ignores duplicate submissions while `,m.jsx(t.code,{children:`authFormLoading`}),` is `,m.jsx(t.code,{children:`true`})]}),`
`,m.jsxs(t.li,{children:[`Aborts submission if the registered `,m.jsx(t.code,{children:`form`}),` instance returns `,m.jsx(t.code,{children:`false`}),` from `,m.jsx(t.code,{children:`checkValidity()`})]}),`
`,m.jsxs(t.li,{children:[`Trims whitespace from `,m.jsx(t.code,{children:`authFormIdentifier`}),` and calls `,m.jsx(t.code,{children:`toFocus()`}),` on the identifier or password field when empty`]}),`
`,m.jsxs(t.li,{children:[`Sends credentials via `,m.jsx(t.code,{children:`useCmsAuth().loginAuth({ identifier, password })`})]}),`
`,m.jsxs(t.li,{children:[`Clears `,m.jsx(t.code,{children:`authFormPassword`}),` on success (`,m.jsx(t.code,{children:`isApiSuccess(response) && response.data`}),`)`]}),`
`,m.jsxs(t.li,{children:[`Sets `,m.jsx(t.code,{children:`authFormError`}),` to `,m.jsx(t.code,{children:`true`}),` on failure to display the `,m.jsx(t.code,{children:`alert-error`}),` banner`]}),`
`]})]})}function p(n={}){let{wrapper:t}={...o(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(i,{...n})}):i(n)}var m;function h(){return(h=n((()=>{m=e(),t(),f(),a(),r()})))()}h();export{p as default};