import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f,s}from"./blocks-umuVUz35.js";import{n as o,t as u}from"./storybook-CgyWwr21.js";import{n as l,r,t as d}from"./CmsAuthenticatedWarning.stories-B4O9p2-c.js";function a(e){let n={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsAuthenticatedWarning`,description:`CMS already-authenticated warning banner`,story:l}),`
`,m.jsxs(n.p,{children:[`Reusable CMS warning banner composed strictly through `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` and `,m.jsx(n.code,{children:`ComponentStorage`}),`, displaying a localized notice when an already-authenticated user visits a guest-only authentication screen (such as `,m.jsx(n.code,{children:`CmsAuthorizationForm`}),` or `,m.jsx(n.code,{children:`CmsPasswordResetForm`}),`).`]}),`
`,m.jsx(n.p,{children:`All UI primitives are resolved dynamically by their registered names so host applications can customize or substitute design-system components without modifying the banner implementation.`}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Key Features:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Renders exclusively via `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` (`,m.jsx(n.code,{children:`alert-warning`}),`) with zero direct UI library imports`]}),`
`,m.jsxs(n.li,{children:[`Resolves the default `,m.jsx(n.code,{children:`cms-auth-already_authenticated`}),` message reactively across 16 languages via `,m.jsx(n.code,{children:`useTranslateRef`})]}),`
`,m.jsxs(n.li,{children:[`Supports an optional `,m.jsx(n.code,{children:`label`}),` prop to override the default warning copy (falling back to the translation when omitted or empty)`]}),`
`,m.jsxs(n.li,{children:[`Provides accessible live-region semantics (`,m.jsx(n.code,{children:`role="status"`}),`, `,m.jsx(n.code,{children:`aria-live="polite"`}),`)`]}),`
`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Guest-only CMS sign-in pages (`,m.jsx(n.code,{children:`CmsAuthorizationForm`}),`)`]}),`
`,m.jsxs(n.li,{children:[`Guest-only password reset flows (`,m.jsx(n.code,{children:`CmsPasswordResetForm`}),`)`]}),`
`,m.jsx(n.li,{children:`Custom onboarding or registration views that inform already-authenticated users`}),`
`]}),`
`,m.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(n.p,{children:[`Register `,m.jsx(n.code,{children:`cmsComponentList`}),` in `,m.jsx(n.code,{children:`ComponentStorage`}),` during application startup and render `,m.jsx(n.code,{children:`CmsAuthenticatedWarning`}),` whenever the user is already authenticated.`]}),`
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
`,m.jsx(n.h2,{id:`custom-label`,children:`Custom Label`}),`
`,m.jsxs(n.p,{children:[`Pass the optional `,m.jsx(n.code,{children:`label`}),` prop to override the default localized warning message.`]}),`
`,m.jsx(c,{code:`
<template>
<CmsAuthenticatedWarning label="You are currently signed in. Sign out first to continue." />
</template>
`,language:`html`}),`
`,m.jsx(n.h2,{id:`props`,children:`Props`}),`
`,m.jsxs(n.p,{children:[`| Prop | Type | Default | Description |
|---|---|---|---|
| `,m.jsx(n.code,{children:`label`}),` | `,m.jsx(n.code,{children:`string`}),` | `,m.jsx(n.code,{children:`undefined`}),` | Optional custom warning text overriding the default `,m.jsx(n.code,{children:`cms-auth-already_authenticated`}),` translation |`]}),`
`,m.jsx(n.h2,{id:`registered-ui-component`,children:`Registered UI Component`}),`
`,m.jsxs(n.p,{children:[`The component resolves the following entry from `,m.jsx(n.code,{children:`ComponentStorage`}),` through `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),`:`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`alert-warning`}),` — Warning banner configured with `,m.jsx(n.code,{children:`palette: 'amber'`}),` in `,m.jsx(n.code,{children:`cmsComponentAppearanceList.ts`})]}),`
`]}),`
`,m.jsx(n.h2,{id:`localization`,children:`Localization`}),`
`,m.jsxs(n.p,{children:[`The default message is loaded reactively via `,m.jsx(n.code,{children:`useTranslateRef`}),` with an `,m.jsx(n.code,{children:`as const`}),` key tuple:`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-auth-already_authenticated`}),` — Default notice displayed when `,m.jsx(n.code,{children:`label`}),` is omitted or empty`]}),`
`]}),`
`,m.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Renders with `,m.jsx(n.code,{children:`role="status"`}),` and `,m.jsx(n.code,{children:`aria-live="polite"`}),` so screen readers announce the status notice without interrupting ongoing speech.`]}),`
`]})]})}function p(e={}){let{wrapper:n}={...i(),...e.components};return n?m.jsx(n,{...e,children:m.jsx(a,{...e})}):a(e)}var m;function h(){return(h=e((()=>{m=t(),n(),f(),o(),r()})))()}h();export{p as default};