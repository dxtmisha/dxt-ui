import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/computedAsync - Async computed property`}),`
`,c.jsx(t.h1,{id:`computedasync`,children:c.jsx(t.code,{children:`computedAsync`})}),`
`,c.jsxs(t.p,{children:[`Creates a computed property that can handle asynchronous getters. Unlike Vue's standard `,c.jsx(t.code,{children:`computed`}),`, `,c.jsx(t.code,{children:`computedAsync`}),` accepts async functions, synchronous functions, or raw values — the result is automatically resolved and exposed as a reactive computed ref. Initialization is lazy and occurs upon first access to the property.`]}),`
`,c.jsxs(t.p,{children:[`Only the current evaluation updates the result; late results and errors from previous evaluations are ignored. The watcher belongs to the effect scope where the property was created, even when first accessed later. Pending results are discarded when that scope stops. On the server, only `,c.jsx(t.code,{children:`initialState`}),` is returned without evaluating the getter.`]}),`
`,c.jsxs(t.p,{children:[`A resolved value matching the `,c.jsx(t.code,{children:`ignore`}),` argument (defaulting to `,c.jsx(t.code,{children:`undefined`}),`) is ignored and does not overwrite previous data. A current getter error clears the data and is reported through `,c.jsx(t.code,{children:`ErrorCenter`}),` with group `,c.jsx(t.code,{children:`functional`}),` and code `,c.jsx(t.code,{children:`computed-async`}),`. Reactive dependencies must be accessed before the first `,c.jsx(t.code,{children:`await`}),` statement because dependencies accessed after an asynchronous pause are not tracked by the watcher.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getter: (() => Promise<R> | R) | Promise<R> | R`}),` — An async function, synchronous function, promise, or raw value to compute the result from.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initialState?: (() => I) | I`}),` — The initial result or a factory evaluated once when the property is created (supports a distinct type `,c.jsx(t.code,{children:`I`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ignore?: R`}),` — A value to ignore (defaulting to `,c.jsx(t.code,{children:`undefined`}),`, preserving previous data).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`debugOptions?: DebuggerOptions`}),` — Options used for debugging reactive computations, supported by Vue.js.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ComputedRef<R | I | undefined>`}),` — A reactive computed ref containing the resolved result of the getter.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computedAsync } from '@dxtmisha/functional'

// Initial state
const status = computedAsync(async () => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return 'online'
}, 'offline')
// status.value is 'offline' immediately, and 'online' after 1 second

// Async getter
const data = computedAsync(async () => {
  const response = await fetch('/api/data')
  return response.json()
})

// Sync getter
const label = computedAsync(() => 'Hello, World!')

// Raw value
const count = computedAsync(42)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};