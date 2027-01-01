import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/toRefItem - Reactive Ref Normalization`}),`
`,c.jsx(r.h1,{id:`torefitem`,children:c.jsx(r.code,{children:`toRefItem`})}),`
`,c.jsxs(r.p,{children:[`A utility function that ensures a value is a reactive `,c.jsx(r.code,{children:`Ref`}),`. If the input is already a `,c.jsx(r.code,{children:`Ref`}),`, it is returned as is. If the input is an ordinary value, it is wrapped in a new `,c.jsx(r.code,{children:`Ref`}),`. This is useful for functions that expect a reactive reference as an argument.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`item: RefOrNormal<T>`}),` — A reactive variable (`,c.jsx(r.code,{children:`Ref`}),`) or an ordinary value.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`Ref<T>`}),` — A reactive `,c.jsx(r.code,{children:`Ref`}),` containing the value.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { toRefItem } from '@dxtmisha/functional'

const existingRef = ref(10)
const ordinaryValue = 20

const normalized1 = toRefItem(existingRef)   // Returns original ref
const normalized2 = toRefItem(ordinaryValue) // Returns new ref(20)

console.log(normalized1.value) // 10
console.log(normalized2.value) // 20
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};