import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Async & Timers/executePromise - Execute Promise or function`}),`
`,c.jsx(n.h1,{id:`executepromise`,children:c.jsx(n.code,{children:`executePromise`})}),`
`,c.jsx(n.p,{children:`A robust utility for safely executing and awaiting results from flexible sources. It handles synchronous values, Promises, and functions (both synchronous and asynchronous) by ensuring the final result is always resolved and returned as a Promise.`}),`
`,c.jsxs(n.p,{children:[`Under the hood, it leverages `,c.jsx(n.code,{children:`executeFunction`}),` to resolve callables and then ensures that if the result is a `,c.jsx(n.code,{children:`Promise`}),`, it is properly awaited.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback`}),` — A function, promise, or value. An empty call resolves to `,c.jsx(n.code,{children:`undefined`}),` and is allowed when the result type accepts it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...args: Args`}),` (optional) — Arguments to pass to the function if `,c.jsx(n.code,{children:`callback`}),` is callable.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Promise<Awaited<T>>`}),` — A promise that resolves to the computed or provided value, including `,c.jsx(n.code,{children:`undefined`}),` when the source can be absent.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { executePromise } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};