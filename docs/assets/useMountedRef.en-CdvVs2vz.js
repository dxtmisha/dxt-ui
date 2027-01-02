import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useMountedRef - Mounted state of the component`}),`
`,c.jsx(t.h1,{id:`usemountedref`,children:c.jsx(t.code,{children:`useMountedRef`})}),`
`,c.jsxs(t.p,{children:[`Composable that tracks whether the `,c.jsx(t.strong,{children:`current Vue component instance`}),` is mounted on the client. The value is `,c.jsx(t.code,{children:`false`}),` during SSR and initial setup, becomes `,c.jsx(t.code,{children:`true`}),` after mount and returns to `,c.jsx(t.code,{children:`false`}),` on unmount.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ShallowRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` while the component is mounted.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useMountedRef } from '@dxtmisha/functional'
import { watch } from 'vue'

const isMounted = useMountedRef()

watch(isMounted, (value) => {
  if (value) {
    // browser-only work is safe here
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};