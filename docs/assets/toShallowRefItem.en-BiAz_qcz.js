import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/toShallowRefItem - Shallow Reactive Ref Normalization`}),`
`,c.jsx(t.h1,{id:`toshallowrefitem`,children:c.jsx(t.code,{children:`toShallowRefItem`})}),`
`,c.jsxs(t.p,{children:[`A utility function that ensures a value is a shallow reactive `,c.jsx(t.code,{children:`ShallowRef`}),`. If the input is already a `,c.jsx(t.code,{children:`Ref`}),` or `,c.jsx(t.code,{children:`ShallowRef`}),`, it is returned as is. If the input is an ordinary value, it is wrapped in a new `,c.jsx(t.code,{children:`shallowRef`}),` without deep proxying of nested object properties.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: RefOrNormal<T>`}),` — A reactive variable (`,c.jsx(t.code,{children:`Ref`}),`), shallow reactive reference (`,c.jsx(t.code,{children:`ShallowRef`}),`), or an ordinary value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ShallowRef<T>`}),` — A shallow reactive reference containing the value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { shallowRef } from 'vue'
import { toShallowRefItem } from '@dxtmisha/functional'

const existingShallow = shallowRef({ count: 1 })
const largeDataset = { items: [1, 2, 3], meta: { total: 3 } }

const normalized1 = toShallowRefItem(existingShallow) // Returns original shallowRef
const normalized2 = toShallowRefItem(largeDataset)    // Returns new shallowRef without deep proxying

// Triggering reactivity only occurs on root value replacement:
normalized2.value = { items: [1, 2, 3, 4], meta: { total: 4 } }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};