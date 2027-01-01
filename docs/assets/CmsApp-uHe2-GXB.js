import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f,s}from"./blocks-umuVUz35.js";import{n as o,t as u}from"./storybook-CgyWwr21.js";import{n as l,r,t as d}from"./CmsApp.stories-Db8buoYS.js";function a(e){let n={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsApp`,description:`Master CMS entry-point component`,story:l}),`
`,m.jsxs(n.p,{children:[`Master entry-point component that external applications mount to run `,m.jsx(n.code,{children:`@dxtmisha/cms`}),`. On mount, it triggers the current-user authorization check via `,m.jsx(n.code,{children:`useCmsUser().initUser()`}),` and switches between `,m.jsx(n.code,{children:`CmsPage`}),` (when authenticated) and `,m.jsx(n.code,{children:`CmsAuthorizationPage`}),` (when unauthenticated).`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Key Features:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Single drop-in entry point for external host applications after calling `,m.jsx(n.code,{children:`initCms(...)`})]}),`
`,m.jsxs(n.li,{children:[`Automatically initializes the current session check via `,m.jsx(n.code,{children:`useCmsUser().initUser()`})]}),`
`,m.jsxs(n.li,{children:[`Renders `,m.jsx(n.code,{children:`CmsPage`}),` (or custom `,m.jsx(n.code,{children:`default`}),` slot content) when `,m.jsx(n.code,{children:`isUserAuthenticated`}),` is `,m.jsx(n.code,{children:`true`})]}),`
`,m.jsxs(n.li,{children:[`Renders `,m.jsx(n.code,{children:`CmsAuthorizationPage`}),` when unauthenticated and initial loading has completed`]}),`
`,m.jsx(n.li,{children:`Prevents flashing the sign-in screen while the initial authentication check is in progress`}),`
`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Mounting the entire `,m.jsx(n.code,{children:`@dxtmisha/cms`}),` interface inside a host Vue application`]}),`
`,m.jsx(n.li,{children:`Embedding CMS authentication and workspace switching on a dedicated admin route`}),`
`,m.jsxs(n.li,{children:[`Replacing the default authenticated view with a custom host workspace via the `,m.jsx(n.code,{children:`default`}),` slot`]}),`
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
`,m.jsx(n.h2,{id:`custom-authenticated-workspace`,children:`Custom Authenticated Workspace`}),`
`,m.jsxs(n.p,{children:[`Pass custom content into the `,m.jsx(n.code,{children:`default`}),` slot to replace the built-in `,m.jsx(n.code,{children:`CmsPage`}),` once the user is authenticated while keeping automatic session checking and `,m.jsx(n.code,{children:`CmsAuthorizationPage`}),` fallback.`]}),`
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
`,m.jsx(n.h2,{id:`slots`,children:`Slots`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`default: VNode`}),` — Optional authenticated workspace content overriding the default `,m.jsx(n.code,{children:`CmsPage`}),`.`]}),`
`]})]})}function p(e={}){let{wrapper:n}={...i(),...e.components};return n?m.jsx(n,{...e,children:m.jsx(a,{...e})}):a(e)}var m;function h(){return(h=e((()=>{m=t(),n(),f(),o(),r()})))()}h();export{p as default};