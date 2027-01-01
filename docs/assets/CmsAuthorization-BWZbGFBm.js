import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f,s,z as o}from"./blocks-C1quEkYq.js";import{n as a,t as u}from"./storybook-BUGJd5Xg.js";import{n as l,r,t as d}from"./CmsAuthorization.stories-Djf-KKzL.js";function i(n){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsAuthorization`,description:`Combined CMS authentication flow (sign-in and password reset)`,story:l}),`
`,m.jsxs(t.p,{children:[`Ready-to-use combined CMS authentication component uniting `,m.jsx(t.code,{children:`CmsAuthorizationForm`}),` (sign-in) and `,m.jsx(t.code,{children:`CmsPasswordResetForm`}),` (multi-step password recovery) inside a directional `,m.jsx(t.code,{children:`motion-axis`}),` slide container, with automatic `,m.jsx(t.code,{children:`CmsAuthenticatedWarning`}),` display when the user is already authenticated.`]}),`
`,m.jsxs(t.p,{children:[`All UI primitives are resolved dynamically through `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` and `,m.jsx(t.code,{children:`ComponentStorage`}),`, keeping the component fully decoupled from any specific design system.`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Key Features:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Unites sign-in (`,m.jsx(t.code,{children:`CmsAuthorizationForm`}),`) and password recovery (`,m.jsx(t.code,{children:`CmsPasswordResetForm`}),`) with directional `,m.jsx(t.code,{children:`motion-axis`}),` transitions (`,m.jsx(t.code,{children:`axis: 'x'`}),`, `,m.jsx(t.code,{children:`direction: 'auto'`}),`, `,m.jsx(t.code,{children:`animationHeight: true`}),`)`]}),`
`,m.jsxs(t.li,{children:[`Automatically displays `,m.jsx(t.code,{children:`CmsAuthenticatedWarning`}),` when `,m.jsx(t.code,{children:`useCmsUser().isUserAuthenticated`}),` is `,m.jsx(t.code,{children:`true`})]}),`
`,m.jsxs(t.li,{children:[`Supports controlled or uncontrolled view switching via `,m.jsx(t.code,{children:`mode`}),` (`,m.jsx(t.code,{children:`authorization`}),` | `,m.jsx(t.code,{children:`passwordReset`}),`) and `,m.jsx(t.code,{children:`update:mode`})]}),`
`,m.jsxs(t.li,{children:[`Forwards `,m.jsx(t.code,{children:`password-reset-success`}),` when a new password is saved`]}),`
`,m.jsxs(t.li,{children:[`Respects global `,m.jsx(t.code,{children:`GlobalServer`}),` settings (`,m.jsx(t.code,{children:`CmsGlobalKey.passwordReset`}),`, `,m.jsx(t.code,{children:`passwordResetEmail`}),`, `,m.jsx(t.code,{children:`passwordResetSms`}),`), falling back to `,m.jsx(t.code,{children:`authorization`}),` when password reset is disabled`]}),`
`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsx(t.li,{children:`Standalone CMS login page with built-in password recovery`}),`
`,m.jsx(t.li,{children:`Modal or embedded admin panel authentication widget`}),`
`,m.jsx(t.li,{children:`Re-authentication screen that automatically informs already-signed-in users`}),`
`]}),`
`,m.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(t.p,{children:[`Register `,m.jsx(t.code,{children:`cmsComponentList`}),` in `,m.jsx(t.code,{children:`ComponentStorage`}),` during application startup and place `,m.jsx(t.code,{children:`CmsAuthorization`}),` on your authentication page.`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { ComponentStorage } from '@dxtmisha/functional'
import { CmsAuthorization, cmsComponentList } from '@dxtmisha/cms'

ComponentStorage.addList(cmsComponentList)
<\/script>

<template>
<CmsAuthorization />
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`controlled-mode`,children:`Controlled Mode`}),`
`,m.jsxs(t.p,{children:[`Use `,m.jsx(t.code,{children:`mode`}),` and `,m.jsx(t.code,{children:`@update:mode`}),` to synchronize the active view with external state or URL query parameters.`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { ref } from 'vue'
import { CmsAuthorization, CmsAuthorizationMode } from '@dxtmisha/cms'

const mode = ref<CmsAuthorizationMode>(CmsAuthorizationMode.authorization)
<\/script>

<template>
<CmsAuthorization
  v-model:mode="mode"
  @password-reset-success="mode = CmsAuthorizationMode.authorization"
/>
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`props`,children:`Props`}),`
`,m.jsxs(t.p,{children:[`| Prop | Type | Default | Description |
|---|---|---|---|
| `,m.jsx(t.code,{children:`mode`}),` | `,m.jsx(t.code,{children:`CmsAuthorizationMode`}),` | `,m.jsx(t.code,{children:`undefined`}),` | Optional forced view (`,m.jsx(t.code,{children:`'authorization'`}),` or `,m.jsx(t.code,{children:`'passwordReset'`}),`); every change switches the active slide |`]}),`
`,m.jsx(t.h2,{id:`events`,children:`Events`}),`
`,m.jsxs(t.p,{children:[`| Event | Payload | Description |
|---|---|---|
| `,m.jsx(t.code,{children:`update:mode`}),` | `,m.jsx(t.code,{children:`[mode: CmsAuthorizationMode]`}),` | Emitted when the user switches between `,m.jsx(t.code,{children:`authorization`}),` and `,m.jsx(t.code,{children:`passwordReset`}),` |
| `,m.jsx(t.code,{children:`password-reset-success`}),` | `,m.jsx(t.code,{children:`[]`}),` | Forwarded from `,m.jsx(t.code,{children:`CmsPasswordResetForm`}),` once a new password is saved |`]}),`
`,m.jsx(t.h2,{id:`registered-ui-components`,children:`Registered UI Components`}),`
`,m.jsxs(t.p,{children:[`In addition to the components used by `,m.jsx(t.code,{children:`CmsAuthenticatedWarning`}),`, `,m.jsx(t.code,{children:`CmsAuthorizationForm`}),`, and `,m.jsx(t.code,{children:`CmsPasswordResetForm`}),`, `,m.jsx(t.code,{children:`CmsAuthorization`}),` resolves:`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`motion-axis`}),` — Directional horizontal slide container animating between `,m.jsx(t.code,{children:`#authorization`}),` and `,m.jsx(t.code,{children:`#passwordReset`})]}),`
`]}),`
`,m.jsx(t.h2,{id:`global-configuration`,children:`Global Configuration`}),`
`,m.jsxs(t.p,{children:[`Password recovery availability is controlled via `,m.jsx(t.code,{children:`initCmsGlobal`}),` (`,m.jsx(t.code,{children:`GlobalServer`}),`):`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsGlobalKey.passwordReset`}),` — Master toggle for password recovery`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsGlobalKey.passwordResetEmail`}),` — Enables Email channel`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsGlobalKey.passwordResetSms`}),` — Enables SMS channel`]}),`
`]})]})}function p(n={}){let{wrapper:t}={...o(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(i,{...n})}):i(n)}var m;function h(){return(h=n((()=>{m=e(),t(),f(),a(),r()})))()}h();export{p as default};