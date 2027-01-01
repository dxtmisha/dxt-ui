import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/executeFunctionRef - Function & Ref Resolver`}),`
`,c.jsx(r.h1,{id:`executefunctionref`,children:c.jsx(r.code,{children:`executeFunctionRef`})}),`
`,c.jsxs(r.p,{children:[`A utility function that executes the argument if it is a function, and unwraps the resulting Vue `,c.jsx(r.code,{children:`Ref`}),` if it is reactive. If the argument is a reactive `,c.jsx(r.code,{children:`Ref`}),` or an ordinary value, it unwraps or returns it directly. This is useful for resolving values that might be static, reactive, or dynamically returned from a getter function.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`data: RefOrNormalOrFunction<T>`}),` — A reactive reference (`,c.jsx(r.code,{children:`Ref`}),`), a plain value, or a function returning them.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Returns:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`T`}),` — The fully resolved and unwrapped value.`]}),`
`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { executeFunctionRef } from '@dxtmisha/functional'

const count = ref(10)
const normalValue = 20
const getter = () => ref(30)

console.log(executeFunctionRef(count))       // 10
console.log(executeFunctionRef(normalValue)) // 20
console.log(executeFunctionRef(getter))      // 30
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};