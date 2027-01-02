import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/executeFunctionRef - Function & Ref Resolver`}),`
`,c.jsx(t.h1,{id:`executefunctionref`,children:c.jsx(t.code,{children:`executeFunctionRef`})}),`
`,c.jsxs(t.p,{children:[`A utility function that executes the argument if it is a function, and unwraps the resulting Vue `,c.jsx(t.code,{children:`Ref`}),` if it is reactive. If the argument is a reactive `,c.jsx(t.code,{children:`Ref`}),` or an ordinary value, it unwraps or returns it directly. This is useful for resolving values that might be static, reactive, or dynamically returned from a getter function.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: RefOrNormalOrFunction<T>`}),` — A reactive reference (`,c.jsx(t.code,{children:`Ref`}),`), a plain value, or a function returning them.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T`}),` — The fully resolved and unwrapped value.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { executeFunctionRef } from '@dxtmisha/functional'

const count = ref(10)
const normalValue = 20
const getter = () => ref(30)

console.log(executeFunctionRef(count))       // 10
console.log(executeFunctionRef(normalValue)) // 20
console.log(executeFunctionRef(getter))      // 30
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};