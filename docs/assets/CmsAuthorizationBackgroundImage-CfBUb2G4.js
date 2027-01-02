import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f,s,z as o}from"./blocks-Cup6idoX.js";import{r,t as a}from"./storybook-BT6c_zep.js";import{n as l,r as u,t as d}from"./CmsAuthorizationBackgroundImage.stories-BGkJYVWn.js";function i(n){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(a,{name:`CmsAuthorizationBackgroundImage`,description:`CMS authorization page background`,story:l}),`
`,m.jsxs(t.p,{children:[`Decorative background image of the authorization page, rendered through `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` (`,m.jsx(t.code,{children:`image-cover`}),`). It fills the nearest positioned parent, stays behind the content and is hidden from assistive technologies. It is an internal element of `,m.jsx(t.code,{children:`@dxtmisha/cms`}),` and is not exported from the library.`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Key Features:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Takes a static URL or a resolver from `,m.jsx(t.code,{children:`GlobalServer`}),` through `,m.jsx(t.code,{children:`useCmsAuthorizationBackground`})]}),`
`,m.jsx(t.li,{children:`Tints the image according to the time of day`}),`
`,m.jsx(t.li,{children:`Renders nothing when the image is empty`}),`
`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsx(t.li,{children:`Background of the sign-in page`}),`
`,m.jsx(t.li,{children:`Background of other guest-only CMS screens`}),`
`]}),`
`,m.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(t.p,{children:[`The parent needs `,m.jsx(t.code,{children:`position: relative`}),` and `,m.jsx(t.code,{children:`isolation: isolate`}),`.`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import CmsAuthorizationBackgroundImage from '../components/elements/CmsAuthorizationBackgroundImage/CmsAuthorizationBackgroundImage.vue'
<\/script>

<template>
<div class="page">
  <CmsAuthorizationBackgroundImage />
  <h1>Sign in</h1>
</div>
</template>

<style lang="scss">
.page {
position: relative;
isolation: isolate;
}
</style>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`background-source`,children:`Background Source`}),`
`,m.jsx(t.p,{children:`The component has no props. The picture is configured globally with a URL or a resolver function, synchronous or asynchronous. An empty string turns the background off.`}),`
`,m.jsx(c,{code:`
import { CmsGlobalKey, initCmsGlobal } from '@dxtmisha/cms'

initCmsGlobal({
[CmsGlobalKey.authorizationBackground]: async () => '/background.jpg'
})
`,language:`ts`}),`
`,m.jsx(t.h2,{id:`time-of-day`,children:`Time of Day`}),`
`,m.jsxs(t.p,{children:[`The root element receives the `,m.jsx(t.code,{children:`--morning`}),`, `,m.jsx(t.code,{children:`--day`}),`, `,m.jsx(t.code,{children:`--evening`}),` or `,m.jsx(t.code,{children:`--night`}),` modifier, and the matching `,m.jsx(t.code,{children:`--cms-background-filter-*`}),` variable tints the image.`]})]})}function p(n={}){let{wrapper:t}={...o(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(i,{...n})}):i(n)}var m;function h(){return(h=n((()=>{m=e(),t(),f(),r(),u()})))()}h();export{p as default};