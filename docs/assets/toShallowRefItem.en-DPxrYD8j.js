import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/toShallowRefItem - Shallow Reactive Ref Normalization`}),`
`,c.jsx(n.h1,{id:`toshallowrefitem`,children:c.jsx(n.code,{children:`toShallowRefItem`})}),`
`,c.jsxs(n.p,{children:[`A utility function that ensures a value is a shallow reactive `,c.jsx(n.code,{children:`ShallowRef`}),`. If the input is already a `,c.jsx(n.code,{children:`Ref`}),` or `,c.jsx(n.code,{children:`ShallowRef`}),`, it is returned as is. If the input is an ordinary value, it is wrapped in a new `,c.jsx(n.code,{children:`shallowRef`}),` without deep proxying of nested object properties.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: RefOrNormal<T>`}),` — A reactive variable (`,c.jsx(n.code,{children:`Ref`}),`), shallow reactive reference (`,c.jsx(n.code,{children:`ShallowRef`}),`), or an ordinary value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ShallowRef<T>`}),` — A shallow reactive reference containing the value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { shallowRef } from 'vue'
import { toShallowRefItem } from '@dxtmisha/functional'

const existingShallow = shallowRef({ count: 1 })
const largeDataset = { items: [1, 2, 3], meta: { total: 3 } }

const normalized1 = toShallowRefItem(existingShallow) // Returns original shallowRef
const normalized2 = toShallowRefItem(largeDataset)    // Returns new shallowRef without deep proxying

// Triggering reactivity only occurs on root value replacement:
normalized2.value = { items: [1, 2, 3, 4], meta: { total: 4 } }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};