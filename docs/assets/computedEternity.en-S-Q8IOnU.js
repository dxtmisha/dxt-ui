import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/computedEternity - Persistent computed property`}),`
`,c.jsx(t.h1,{id:`computedeternity`,children:c.jsx(t.code,{children:`computedEternity`})}),`
`,c.jsxs(t.p,{children:[`Creates a computed property that is evaluated on demand and cached. The value is updated automatically when reactive dependencies change, but only after it has been accessed at least once. The watcher runs inside `,c.jsx(t.code,{children:`EffectScopeGlobal`}),` and remains active throughout the application's lifecycle, making it suitable for properties that should persist globally after the first access.`]}),`
`,c.jsxs(t.p,{children:[`When asynchronous evaluations overlap, only the latest evaluation can update the value; results and errors from older evaluations are ignored. While the latest evaluation is pending, the previous resolved value or `,c.jsx(t.code,{children:`initialState`}),` is retained. Without a DOM runtime (SSR), evaluation is skipped and the initial state is returned.`]}),`
`,c.jsxs(t.p,{children:[`If the current evaluation throws or rejects, the cached value resets to `,c.jsx(t.code,{children:`initialState`}),` and the error is reported through `,c.jsx(t.code,{children:`ErrorCenter`}),` (group `,c.jsx(t.code,{children:`functional`}),`, code `,c.jsx(t.code,{children:`computed-eternity`}),`). Assigning a value to the returned ref also reports a read-only error through `,c.jsx(t.code,{children:`ErrorCenter`}),`. Reactive dependencies must be accessed before the first `,c.jsx(t.code,{children:`await`}),` statement.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getter: (() => Promise<T> | T) | Promise<T> | T`}),` — A synchronous or asynchronous evaluator function, promise, or direct value; reactive dependencies are tracked before the first `,c.jsx(t.code,{children:`await`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initialState?: (() => I) | I`}),` — The initial cached value or a factory executed immediately when the ref is created.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Ref<ComputedEternityValue<T, I>>`}),` — A reactive custom ref containing the initial or latest resolved result of the getter.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};