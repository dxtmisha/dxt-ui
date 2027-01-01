import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f,s,z as o}from"./blocks-C1quEkYq.js";import{n as a,t as u}from"./storybook-BUGJd5Xg.js";import{n as l,r,t as d}from"./CmsApp.stories-CEZL8ZA5.js";function i(n){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsApp`,description:`Master CMS entry-point component`,story:l}),`
`,m.jsxs(t.p,{children:[`Master entry-point component that external applications mount to run `,m.jsx(t.code,{children:`@dxtmisha/cms`}),`. On mount, it triggers the current-user authorization check via `,m.jsx(t.code,{children:`useCmsUser().initUser()`}),` and switches between `,m.jsx(t.code,{children:`CmsPage`}),` (when authenticated) and `,m.jsx(t.code,{children:`CmsAuthorizationPage`}),` (when unauthenticated).`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Key Features:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Single drop-in entry point for external host applications after calling `,m.jsx(t.code,{children:`initCms(...)`})]}),`
`,m.jsxs(t.li,{children:[`Automatically initializes the current session check via `,m.jsx(t.code,{children:`useCmsUser().initUser()`})]}),`
`,m.jsxs(t.li,{children:[`Renders `,m.jsx(t.code,{children:`CmsPage`}),` (or custom `,m.jsx(t.code,{children:`default`}),` slot content) when `,m.jsx(t.code,{children:`isUserAuthenticated`}),` is `,m.jsx(t.code,{children:`true`})]}),`
`,m.jsxs(t.li,{children:[`Renders `,m.jsx(t.code,{children:`CmsAuthorizationPage`}),` when unauthenticated and initial loading has completed`]}),`
`,m.jsx(t.li,{children:`Prevents flashing the sign-in screen while the initial authentication check is in progress`}),`
`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Mounting the entire `,m.jsx(t.code,{children:`@dxtmisha/cms`}),` interface inside a host Vue application`]}),`
`,m.jsx(t.li,{children:`Embedding CMS authentication and workspace switching on a dedicated admin route`}),`
`,m.jsxs(t.li,{children:[`Replacing the default authenticated view with a custom host workspace via the `,m.jsx(t.code,{children:`default`}),` slot`]}),`
`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { CmsApp, initCms } from '@dxtmisha/cms'

initCms()
<\/script>

<template>
<CmsApp />
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`custom-authenticated-workspace`,children:`Custom Authenticated Workspace`}),`
`,m.jsxs(t.p,{children:[`Pass custom content into the `,m.jsx(t.code,{children:`default`}),` slot to replace the built-in `,m.jsx(t.code,{children:`CmsPage`}),` once the user is authenticated while keeping automatic session checking and `,m.jsx(t.code,{children:`CmsAuthorizationPage`}),` fallback.`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { CmsApp, initCms } from '@dxtmisha/cms'

initCms()
<\/script>

<template>
<CmsApp>
  <MyCustomAdminWorkspace />
</CmsApp>
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`slots`,children:`Slots`}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`default: VNode`}),` — Optional authenticated workspace content overriding the default `,m.jsx(t.code,{children:`CmsPage`}),`.`]}),`
`]})]})}function p(n={}){let{wrapper:t}={...o(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(i,{...n})}):i(n)}var m;function h(){return(h=n((()=>{m=e(),t(),f(),a(),r()})))()}h();export{p as default};