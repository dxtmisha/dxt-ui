import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f,s,z as o}from"./blocks-Cup6idoX.js";import{r,t as a}from"./storybook-BT6c_zep.js";import{n as l,r as u,t as d}from"./CmsAuthenticatedWarning.stories-BhkqBJS1.js";function i(n){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(a,{name:`CmsAuthenticatedWarning`,description:`CMS already-authenticated warning banner`,story:l}),`
`,m.jsxs(t.p,{children:[`Reusable CMS warning banner composed strictly through `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` and `,m.jsx(t.code,{children:`ComponentStorage`}),`, displaying a localized notice when an already-authenticated user visits a guest-only authentication screen (such as `,m.jsx(t.code,{children:`CmsAuthorizationForm`}),` or `,m.jsx(t.code,{children:`CmsPasswordResetForm`}),`).`]}),`
`,m.jsx(t.p,{children:`All UI primitives are resolved dynamically by their registered names so host applications can customize or substitute design-system components without modifying the banner implementation.`}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Key Features:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Renders exclusively via `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` (`,m.jsx(t.code,{children:`alert-warning`}),`) with zero direct UI library imports`]}),`
`,m.jsxs(t.li,{children:[`Resolves the default `,m.jsx(t.code,{children:`cms-auth-already_authenticated`}),` message reactively across 16 languages via `,m.jsx(t.code,{children:`useTranslateRef`})]}),`
`,m.jsxs(t.li,{children:[`Supports an optional `,m.jsx(t.code,{children:`label`}),` prop to override the default warning copy (falling back to the translation when omitted or empty)`]}),`
`,m.jsxs(t.li,{children:[`Provides accessible live-region semantics (`,m.jsx(t.code,{children:`role="status"`}),`, `,m.jsx(t.code,{children:`aria-live="polite"`}),`)`]}),`
`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Guest-only CMS sign-in pages (`,m.jsx(t.code,{children:`CmsAuthorizationForm`}),`)`]}),`
`,m.jsxs(t.li,{children:[`Guest-only password reset flows (`,m.jsx(t.code,{children:`CmsPasswordResetForm`}),`)`]}),`
`,m.jsx(t.li,{children:`Custom onboarding or registration views that inform already-authenticated users`}),`
`]}),`
`,m.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(t.p,{children:[`Register `,m.jsx(t.code,{children:`cmsComponentList`}),` in `,m.jsx(t.code,{children:`ComponentStorage`}),` during application startup and render `,m.jsx(t.code,{children:`CmsAuthenticatedWarning`}),` whenever the user is already authenticated.`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { ComponentStorage } from '@dxtmisha/functional'
import { CmsAuthenticatedWarning, cmsComponentList } from '@dxtmisha/cms'

ComponentStorage.addList(cmsComponentList)
<\/script>

<template>
<CmsAuthenticatedWarning />
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`custom-label`,children:`Custom Label`}),`
`,m.jsxs(t.p,{children:[`Pass the optional `,m.jsx(t.code,{children:`label`}),` prop to override the default localized warning message.`]}),`
`,m.jsx(c,{code:`
<template>
<CmsAuthenticatedWarning label="You are currently signed in. Sign out first to continue." />
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`props`,children:`Props`}),`
`,m.jsxs(t.p,{children:[`| Prop | Type | Default | Description |
|---|---|---|---|
| `,m.jsx(t.code,{children:`label`}),` | `,m.jsx(t.code,{children:`string`}),` | `,m.jsx(t.code,{children:`undefined`}),` | Optional custom warning text overriding the default `,m.jsx(t.code,{children:`cms-auth-already_authenticated`}),` translation |`]}),`
`,m.jsx(t.h2,{id:`registered-ui-component`,children:`Registered UI Component`}),`
`,m.jsxs(t.p,{children:[`The component resolves the following entry from `,m.jsx(t.code,{children:`ComponentStorage`}),` through `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),`:`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`alert-warning`}),` — Warning banner configured with `,m.jsx(t.code,{children:`palette: 'amber'`}),` in `,m.jsx(t.code,{children:`cmsComponentAppearanceList.ts`})]}),`
`]}),`
`,m.jsx(t.h2,{id:`localization`,children:`Localization`}),`
`,m.jsxs(t.p,{children:[`The default message is loaded reactively via `,m.jsx(t.code,{children:`useTranslateRef`}),` with an `,m.jsx(t.code,{children:`as const`}),` key tuple:`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-auth-already_authenticated`}),` — Default notice displayed when `,m.jsx(t.code,{children:`label`}),` is omitted or empty`]}),`
`]}),`
`,m.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Renders with `,m.jsx(t.code,{children:`role="status"`}),` and `,m.jsx(t.code,{children:`aria-live="polite"`}),` so screen readers announce the status notice without interrupting ongoing speech.`]}),`
`]})]})}function p(n={}){let{wrapper:t}={...o(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(i,{...n})}):i(n)}var m;function h(){return(h=n((()=>{m=e(),t(),f(),r(),u()})))()}h();export{p as default};