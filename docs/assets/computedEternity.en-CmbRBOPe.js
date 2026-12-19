import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/computedEternity - Persistent computed property`}),`
`,c.jsx(n.h1,{id:`computedeternity`,children:c.jsx(n.code,{children:`computedEternity`})}),`
`,c.jsxs(n.p,{children:[`Creates a computed property that is evaluated on demand and cached. The value is updated automatically when reactive dependencies change, but only after it has been accessed at least once. The watcher runs inside `,c.jsx(n.code,{children:`EffectScopeGlobal`}),` and remains active throughout the application's lifecycle, making it suitable for properties that should persist globally after the first access.`]}),`
`,c.jsxs(n.p,{children:[`When asynchronous evaluations overlap, only the latest evaluation can update the value; results and errors from older evaluations are ignored. While the latest evaluation is pending, the previous resolved value or `,c.jsx(n.code,{children:`initialState`}),` is retained. Without a DOM runtime (SSR), evaluation is skipped and the initial state is returned.`]}),`
`,c.jsxs(n.p,{children:[`If the current evaluation throws or rejects, the cached value resets to `,c.jsx(n.code,{children:`initialState`}),` and the error is reported through `,c.jsx(n.code,{children:`ErrorCenter`}),` (group `,c.jsx(n.code,{children:`functional`}),`, code `,c.jsx(n.code,{children:`computed-eternity`}),`). Assigning a value to the returned ref also reports a read-only error through `,c.jsx(n.code,{children:`ErrorCenter`}),`. Reactive dependencies must be accessed before the first `,c.jsx(n.code,{children:`await`}),` statement.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getter: (() => Promise<T> | T) | Promise<T> | T`}),` — A synchronous or asynchronous evaluator function, promise, or direct value; reactive dependencies are tracked before the first `,c.jsx(n.code,{children:`await`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initialState?: (() => I) | I`}),` — The initial cached value or a factory executed immediately when the ref is created.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Ref<ComputedEternityValue<T, I>>`}),` — A reactive custom ref containing the initial or latest resolved result of the getter.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { computedEternity } from '@dxtmisha/functional'

// Initial state
const status = computedEternity(async () => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return 'online'
}, 'offline')
// status.value is 'offline' until the getter resolves

// Async getter - will only be called when 'data.value' is first accessed
const data = computedEternity(async () => {
  const response = await fetch('/api/data')
  return response.json()
})

// Reactive dependency with initial value
const count = ref(1)
const double = computedEternity(() => count.value * 2, 0)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};