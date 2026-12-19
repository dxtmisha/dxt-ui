import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/computedAsync - Async computed property`}),`
`,c.jsx(n.h1,{id:`computedasync`,children:c.jsx(n.code,{children:`computedAsync`})}),`
`,c.jsxs(n.p,{children:[`Creates a computed property that can handle asynchronous getters. Unlike Vue's standard `,c.jsx(n.code,{children:`computed`}),`, `,c.jsx(n.code,{children:`computedAsync`}),` accepts async functions, synchronous functions, or raw values — the result is automatically resolved and exposed as a reactive computed ref. Initialization is lazy and occurs upon first access to the property.`]}),`
`,c.jsxs(n.p,{children:[`Only the current evaluation updates the result; late results and errors from previous evaluations are ignored. The watcher belongs to the effect scope where the property was created, even when first accessed later. Pending results are discarded when that scope stops. On the server, only `,c.jsx(n.code,{children:`initialState`}),` is returned without evaluating the getter.`]}),`
`,c.jsxs(n.p,{children:[`A resolved value matching the `,c.jsx(n.code,{children:`ignore`}),` argument (defaulting to `,c.jsx(n.code,{children:`undefined`}),`) is ignored and does not overwrite previous data. A current getter error clears the data and is reported through `,c.jsx(n.code,{children:`ErrorCenter`}),` with group `,c.jsx(n.code,{children:`functional`}),` and code `,c.jsx(n.code,{children:`computed-async`}),`. Reactive dependencies must be accessed before the first `,c.jsx(n.code,{children:`await`}),` statement because dependencies accessed after an asynchronous pause are not tracked by the watcher.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getter: (() => Promise<R> | R) | Promise<R> | R`}),` — An async function, synchronous function, promise, or raw value to compute the result from.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initialState?: (() => I) | I`}),` — The initial result or a factory evaluated once when the property is created (supports a distinct type `,c.jsx(n.code,{children:`I`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ignore?: R`}),` — A value to ignore (defaulting to `,c.jsx(n.code,{children:`undefined`}),`, preserving previous data).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`debugOptions?: DebuggerOptions`}),` — Options used for debugging reactive computations, supported by Vue.js.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ComputedRef<R | I | undefined>`}),` — A reactive computed ref containing the resolved result of the getter.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computedAsync } from '@dxtmisha/functional'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};