import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Async & Timers/executePromise - Execute Promise or function`}),`
`,c.jsx(t.h1,{id:`executepromise`,children:c.jsx(t.code,{children:`executePromise`})}),`
`,c.jsx(t.p,{children:`A robust utility for safely executing and awaiting results from flexible sources. It handles synchronous values, Promises, and functions (both synchronous and asynchronous) by ensuring the final result is always resolved and returned as a Promise.`}),`
`,c.jsxs(t.p,{children:[`Under the hood, it leverages `,c.jsx(t.code,{children:`executeFunction`}),` to resolve callables and then ensures that if the result is a `,c.jsx(t.code,{children:`Promise`}),`, it is properly awaited.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback`}),` — A function, promise, or value. An empty call resolves to `,c.jsx(t.code,{children:`undefined`}),` and is allowed when the result type accepts it.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...args: Args`}),` (optional) — Arguments to pass to the function if `,c.jsx(t.code,{children:`callback`}),` is callable.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Promise<Awaited<T>>`}),` — A promise that resolves to the computed or provided value, including `,c.jsx(t.code,{children:`undefined`}),` when the source can be absent.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { executePromise } from '@dxtmisha/functional-basic'

// 1. Awaiting an async function
const fetchData = async (id: number) => {
  return await fetch(\`/api/user/\${id}\`).then(res => res.json())
}
const user = await executePromise(fetchData, 123)

// 2. Handling a synchronous function
const getName = () => 'John Doe'
const name = await executePromise(getName) // returns Promise resolving to 'John Doe'

// 3. Resolving a static value
const result = await executePromise('Immediate Data')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};