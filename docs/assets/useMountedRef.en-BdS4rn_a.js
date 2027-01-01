import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useMountedRef - Mounted state of the component`}),`
`,c.jsx(r.h1,{id:`usemountedref`,children:c.jsx(r.code,{children:`useMountedRef`})}),`
`,c.jsxs(r.p,{children:[`Composable that tracks whether the `,c.jsx(r.strong,{children:`current Vue component instance`}),` is mounted on the client. The value is `,c.jsx(r.code,{children:`false`}),` during SSR and initial setup, becomes `,c.jsx(r.code,{children:`true`}),` after mount and returns to `,c.jsx(r.code,{children:`false`}),` on unmount.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Returns:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`ShallowRef<boolean>`}),` — `,c.jsx(r.code,{children:`true`}),` while the component is mounted.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useMountedRef } from '@dxtmisha/functional'
import { watch } from 'vue'

const isMounted = useMountedRef()

watch(isMounted, (value) => {
  if (value) {
    // browser-only work is safe here
  }
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};