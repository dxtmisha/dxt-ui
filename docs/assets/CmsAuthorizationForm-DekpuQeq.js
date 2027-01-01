import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f,s}from"./blocks-umuVUz35.js";import{n as o,t as u}from"./storybook-CgyWwr21.js";import{n as l,r,t as d}from"./CmsAuthorizationForm.stories-BwnSpPJ8.js";function a(e){let n={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsAuthorizationForm`,description:`CMS user authorization form`,story:l}),`
`,m.jsxs(n.p,{children:[`Ready-to-use CMS sign-in form composed strictly through `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` and `,m.jsx(n.code,{children:`ComponentStorage`}),`, delegating state, validation, focus handling, and submission to `,m.jsx(n.code,{children:`useCmsAuthForm`}),`.`]}),`
`,m.jsx(n.p,{children:`All UI primitives are resolved dynamically by their registered names so host applications can customize or substitute design-system components without modifying the form implementation.`}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Key Features:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Renders exclusively via `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` with zero direct UI library imports`]}),`
`,m.jsxs(n.li,{children:[`Encapsulates reactive state, validation, error state, and submission inside `,m.jsx(n.code,{children:`useCmsAuthForm`})]}),`
`,m.jsxs(n.li,{children:[`Validates form fields with `,m.jsx(n.code,{children:`checkValidity()`}),` and moves focus to the first empty input via `,m.jsx(n.code,{children:`toFocus()`})]}),`
`,m.jsxs(n.li,{children:[`Displays localized error feedback using the registered `,m.jsx(n.code,{children:`alert-error`}),` component with `,m.jsx(n.code,{children:`role="alert"`})]}),`
`,m.jsxs(n.li,{children:[`Prevents duplicate submissions while authentication is in progress by binding `,m.jsx(n.code,{children:`loading`}),` to the submit button`]}),`
`,m.jsxs(n.li,{children:[`Emits `,m.jsx(n.code,{children:`password-reset`}),` when the user clicks the localized password recovery link below the submit button`]}),`
`,m.jsx(n.li,{children:`Clears the password input automatically after a successful sign-in response`}),`
`,m.jsxs(n.li,{children:[`Localizes all visible text across 16 languages through `,m.jsx(n.code,{children:`useTranslateRef`})]}),`
`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsx(n.li,{children:`CMS administration panel sign-in page`}),`
`,m.jsx(n.li,{children:`Session re-authentication screen`}),`
`,m.jsx(n.li,{children:`Embedded authorization section inside a custom CMS layout`}),`
`]}),`
`,m.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(n.p,{children:[`Register `,m.jsx(n.code,{children:`cmsComponentList`}),` in `,m.jsx(n.code,{children:`ComponentStorage`}),` during application startup and place `,m.jsx(n.code,{children:`CmsAuthorizationForm`}),` inside your page or view.`]}),`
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
`,m.jsx(n.h2,{id:`registered-ui-components`,children:`Registered UI Components`}),`
`,m.jsxs(n.p,{children:[`The component resolves the following entries from `,m.jsx(n.code,{children:`ComponentStorage`}),` through `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),`:`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`form`}),` — Root form container handling `,m.jsx(n.code,{children:`@submit`}),` and exposing `,m.jsx(n.code,{children:`checkValidity()`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`section`}),` — Outer layout section displaying the title (`,m.jsx(n.code,{children:`label`}),`), description (`,m.jsx(n.code,{children:`description`}),`), and vertical spacing`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`block`}),` — Inner group wrapping the identifier and password input fields`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`input`}),` — Text (`,m.jsx(n.code,{children:`identifier`}),`, `,m.jsx(n.code,{children:`autocomplete="username"`}),`) and password (`,m.jsx(n.code,{children:`password`}),`, `,m.jsx(n.code,{children:`autocomplete="current-password"`}),`) inputs exposing `,m.jsx(n.code,{children:`toFocus()`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`alert-error`}),` — Error banner rendered when `,m.jsx(n.code,{children:`authFormError`}),` is `,m.jsx(n.code,{children:`true`}),` (configured with `,m.jsx(n.code,{children:`palette: 'red'`}),` in `,m.jsx(n.code,{children:`cmsComponentAppearanceList.ts`}),`)`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`button`}),` — Primary submit button bound to `,m.jsx(n.code,{children:`loading`}),` during request execution`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`link`}),` — Password recovery link below the submit button emitting `,m.jsx(n.code,{children:`password-reset`})]}),`
`]}),`
`,m.jsx(n.h2,{id:`events`,children:`Events`}),`
`,m.jsxs(n.p,{children:[`| Event | When it is emitted |
|---|---|
| `,m.jsx(n.code,{children:`password-reset`}),` | The user clicks the forgot-password link while no sign-in request is running |`]}),`
`,m.jsx(n.h2,{id:`localization`,children:`Localization`}),`
`,m.jsxs(n.p,{children:[`All user-visible strings are loaded reactively via `,m.jsx(n.code,{children:`useTranslateRef`}),` with an `,m.jsx(n.code,{children:`as const`}),` key tuple:`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-auth-title`}),` — Section heading label`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-auth-description`}),` — Supporting description below the heading`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-auth-identifier`}),` — Email or username input label`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-auth-password`}),` — Password input label`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-auth-submit`}),` — Submit button label`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-auth-error`}),` — Alert message shown after a failed sign-in attempt`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-auth-forgot_password`}),` — Password recovery link label below the submit button`]}),`
`]}),`
`,m.jsx(n.h2,{id:`validation-and-submission-flow`,children:`Validation and Submission Flow`}),`
`,m.jsxs(n.p,{children:[`Submitting the form calls `,m.jsx(n.code,{children:`submitAuthForm()`}),` from `,m.jsx(n.code,{children:`useCmsAuthForm`}),`:`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Ignores duplicate submissions while `,m.jsx(n.code,{children:`authFormLoading`}),` is `,m.jsx(n.code,{children:`true`})]}),`
`,m.jsxs(n.li,{children:[`Aborts submission if the registered `,m.jsx(n.code,{children:`form`}),` instance returns `,m.jsx(n.code,{children:`false`}),` from `,m.jsx(n.code,{children:`checkValidity()`})]}),`
`,m.jsxs(n.li,{children:[`Trims whitespace from `,m.jsx(n.code,{children:`authFormIdentifier`}),` and calls `,m.jsx(n.code,{children:`toFocus()`}),` on the identifier or password field when empty`]}),`
`,m.jsxs(n.li,{children:[`Sends credentials via `,m.jsx(n.code,{children:`useCmsAuth().loginAuth({ identifier, password })`})]}),`
`,m.jsxs(n.li,{children:[`Clears `,m.jsx(n.code,{children:`authFormPassword`}),` on success (`,m.jsx(n.code,{children:`isApiSuccess(response) && response.data`}),`)`]}),`
`,m.jsxs(n.li,{children:[`Sets `,m.jsx(n.code,{children:`authFormError`}),` to `,m.jsx(n.code,{children:`true`}),` on failure to display the `,m.jsx(n.code,{children:`alert-error`}),` banner`]}),`
`]})]})}function p(e={}){let{wrapper:n}={...i(),...e.components};return n?m.jsx(n,{...e,children:m.jsx(a,{...e})}):a(e)}var m;function h(){return(h=e((()=>{m=t(),n(),f(),o(),r()})))()}h();export{p as default};