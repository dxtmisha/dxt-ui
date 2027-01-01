import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f,s}from"./blocks-umuVUz35.js";import{n as o,t as u}from"./storybook-CgyWwr21.js";import{n as l,r,t as d}from"./CmsAuthorization.stories-DfVuKA8-.js";function a(e){let n={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsAuthorization`,description:`Combined CMS authentication flow (sign-in and password reset)`,story:l}),`
`,m.jsxs(n.p,{children:[`Ready-to-use combined CMS authentication component uniting `,m.jsx(n.code,{children:`CmsAuthorizationForm`}),` (sign-in) and `,m.jsx(n.code,{children:`CmsPasswordResetForm`}),` (multi-step password recovery) inside a directional `,m.jsx(n.code,{children:`motion-axis`}),` slide container, with automatic `,m.jsx(n.code,{children:`CmsAuthenticatedWarning`}),` display when the user is already authenticated.`]}),`
`,m.jsxs(n.p,{children:[`All UI primitives are resolved dynamically through `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` and `,m.jsx(n.code,{children:`ComponentStorage`}),`, keeping the component fully decoupled from any specific design system.`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Key Features:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Unites sign-in (`,m.jsx(n.code,{children:`CmsAuthorizationForm`}),`) and password recovery (`,m.jsx(n.code,{children:`CmsPasswordResetForm`}),`) with directional `,m.jsx(n.code,{children:`motion-axis`}),` transitions (`,m.jsx(n.code,{children:`axis: 'x'`}),`, `,m.jsx(n.code,{children:`direction: 'auto'`}),`, `,m.jsx(n.code,{children:`animationHeight: true`}),`)`]}),`
`,m.jsxs(n.li,{children:[`Automatically displays `,m.jsx(n.code,{children:`CmsAuthenticatedWarning`}),` when `,m.jsx(n.code,{children:`useCmsUser().isUserAuthenticated`}),` is `,m.jsx(n.code,{children:`true`})]}),`
`,m.jsxs(n.li,{children:[`Supports controlled or uncontrolled view switching via `,m.jsx(n.code,{children:`mode`}),` (`,m.jsx(n.code,{children:`authorization`}),` | `,m.jsx(n.code,{children:`passwordReset`}),`) and `,m.jsx(n.code,{children:`update:mode`})]}),`
`,m.jsxs(n.li,{children:[`Forwards `,m.jsx(n.code,{children:`password-reset-success`}),` when a new password is saved`]}),`
`,m.jsxs(n.li,{children:[`Respects global `,m.jsx(n.code,{children:`GlobalServer`}),` settings (`,m.jsx(n.code,{children:`CmsGlobalKey.passwordReset`}),`, `,m.jsx(n.code,{children:`passwordResetEmail`}),`, `,m.jsx(n.code,{children:`passwordResetSms`}),`), falling back to `,m.jsx(n.code,{children:`authorization`}),` when password reset is disabled`]}),`
`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsx(n.li,{children:`Standalone CMS login page with built-in password recovery`}),`
`,m.jsx(n.li,{children:`Modal or embedded admin panel authentication widget`}),`
`,m.jsx(n.li,{children:`Re-authentication screen that automatically informs already-signed-in users`}),`
`]}),`
`,m.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(n.p,{children:[`Register `,m.jsx(n.code,{children:`cmsComponentList`}),` in `,m.jsx(n.code,{children:`ComponentStorage`}),` during application startup and place `,m.jsx(n.code,{children:`CmsAuthorization`}),` on your authentication page.`]}),`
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
`,m.jsx(n.h2,{id:`controlled-mode`,children:`Controlled Mode`}),`
`,m.jsxs(n.p,{children:[`Use `,m.jsx(n.code,{children:`mode`}),` and `,m.jsx(n.code,{children:`@update:mode`}),` to synchronize the active view with external state or URL query parameters.`]}),`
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
`,m.jsx(n.h2,{id:`props`,children:`Props`}),`
`,m.jsxs(n.p,{children:[`| Prop | Type | Default | Description |
|---|---|---|---|
| `,m.jsx(n.code,{children:`mode`}),` | `,m.jsx(n.code,{children:`CmsAuthorizationMode`}),` | `,m.jsx(n.code,{children:`undefined`}),` | Optional forced view (`,m.jsx(n.code,{children:`'authorization'`}),` or `,m.jsx(n.code,{children:`'passwordReset'`}),`); every change switches the active slide |`]}),`
`,m.jsx(n.h2,{id:`events`,children:`Events`}),`
`,m.jsxs(n.p,{children:[`| Event | Payload | Description |
|---|---|---|
| `,m.jsx(n.code,{children:`update:mode`}),` | `,m.jsx(n.code,{children:`[mode: CmsAuthorizationMode]`}),` | Emitted when the user switches between `,m.jsx(n.code,{children:`authorization`}),` and `,m.jsx(n.code,{children:`passwordReset`}),` |
| `,m.jsx(n.code,{children:`password-reset-success`}),` | `,m.jsx(n.code,{children:`[]`}),` | Forwarded from `,m.jsx(n.code,{children:`CmsPasswordResetForm`}),` once a new password is saved |`]}),`
`,m.jsx(n.h2,{id:`registered-ui-components`,children:`Registered UI Components`}),`
`,m.jsxs(n.p,{children:[`In addition to the components used by `,m.jsx(n.code,{children:`CmsAuthenticatedWarning`}),`, `,m.jsx(n.code,{children:`CmsAuthorizationForm`}),`, and `,m.jsx(n.code,{children:`CmsPasswordResetForm`}),`, `,m.jsx(n.code,{children:`CmsAuthorization`}),` resolves:`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`motion-axis`}),` — Directional horizontal slide container animating between `,m.jsx(n.code,{children:`#authorization`}),` and `,m.jsx(n.code,{children:`#passwordReset`})]}),`
`]}),`
`,m.jsx(n.h2,{id:`global-configuration`,children:`Global Configuration`}),`
`,m.jsxs(n.p,{children:[`Password recovery availability is controlled via `,m.jsx(n.code,{children:`initCmsGlobal`}),` (`,m.jsx(n.code,{children:`GlobalServer`}),`):`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsGlobalKey.passwordReset`}),` — Master toggle for password recovery`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsGlobalKey.passwordResetEmail`}),` — Enables Email channel`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsGlobalKey.passwordResetSms`}),` — Enables SMS channel`]}),`
`]})]})}function p(e={}){let{wrapper:n}={...i(),...e.components};return n?m.jsx(n,{...e,children:m.jsx(a,{...e})}):a(e)}var m;function h(){return(h=e((()=>{m=t(),n(),f(),o(),r()})))()}h();export{p as default};