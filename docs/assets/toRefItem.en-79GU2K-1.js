import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/toRefItem - Reactive Ref Normalization`}),`
`,c.jsx(n.h1,{id:`torefitem`,children:c.jsx(n.code,{children:`toRefItem`})}),`
`,c.jsxs(n.p,{children:[`A utility function that ensures a value is a reactive `,c.jsx(n.code,{children:`Ref`}),`. If the input is already a `,c.jsx(n.code,{children:`Ref`}),`, it is returned as is. If the input is an ordinary value, it is wrapped in a new `,c.jsx(n.code,{children:`Ref`}),`. This is useful for functions that expect a reactive reference as an argument.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: RefOrNormal<T>`}),` — A reactive variable (`,c.jsx(n.code,{children:`Ref`}),`) or an ordinary value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Ref<T>`}),` — A reactive `,c.jsx(n.code,{children:`Ref`}),` containing the value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { toRefItem } from '@dxtmisha/functional'

const existingRef = ref(10)
const ordinaryValue = 20

const normalized1 = toRefItem(existingRef)   // Returns original ref
const normalized2 = toRefItem(ordinaryValue) // Returns new ref(20)

console.log(normalized1.value) // 10
console.log(normalized2.value) // 20
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};