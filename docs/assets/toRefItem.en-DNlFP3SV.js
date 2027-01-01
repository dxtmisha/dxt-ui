import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/toRefItem - Reactive Ref Normalization`}),`
`,c.jsx(t.h1,{id:`torefitem`,children:c.jsx(t.code,{children:`toRefItem`})}),`
`,c.jsxs(t.p,{children:[`A utility function that ensures a value is a reactive `,c.jsx(t.code,{children:`Ref`}),`. If the input is already a `,c.jsx(t.code,{children:`Ref`}),`, it is returned as is. If the input is an ordinary value, it is wrapped in a new `,c.jsx(t.code,{children:`Ref`}),`. This is useful for functions that expect a reactive reference as an argument.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: RefOrNormal<T>`}),` — A reactive variable (`,c.jsx(t.code,{children:`Ref`}),`) or an ordinary value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Ref<T>`}),` — A reactive `,c.jsx(t.code,{children:`Ref`}),` containing the value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { toRefItem } from '@dxtmisha/functional'

const existingRef = ref(10)
const ordinaryValue = 20

const normalized1 = toRefItem(existingRef)   // Returns original ref
const normalized2 = toRefItem(ordinaryValue) // Returns new ref(20)

console.log(normalized1.value) // 10
console.log(normalized2.value) // 20
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};