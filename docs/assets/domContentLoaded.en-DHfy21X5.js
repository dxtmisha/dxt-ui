import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domContentLoaded - Execute callback on DOMContentLoaded`}),`
`,c.jsx(t.h1,{id:`domcontentloaded`,children:c.jsx(t.code,{children:`domContentLoaded`})}),`
`,c.jsxs(t.p,{children:[`Executes a callback function when the `,c.jsx(t.code,{children:`DOMContentLoaded`}),` event is fired.`]}),`
`,c.jsxs(t.p,{children:[`If the DOM is already loaded (`,c.jsx(t.code,{children:`document.readyState`}),` is `,c.jsx(t.code,{children:`'interactive'`}),` or `,c.jsx(t.code,{children:`'complete'`}),`) or if executing in a non-DOM environment (such as SSR, when `,c.jsx(t.code,{children:`isServer`}),` is `,c.jsx(t.code,{children:`true`}),`), the callback function is executed immediately. Can also be called without arguments to simply await DOM readiness.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Optional callback function to execute when the DOM is loaded.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isServer = true`}),` — Whether to execute the callback in non-DOM/SSR environments (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Promise<T>`}),` — A promise that resolves with the return value of the callback function.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domContentLoaded } from '@dxtmisha/functional-basic'

// 1. Basic usage with a synchronous callback
domContentLoaded(() => {
  console.log('DOM is ready!')
  document.getElementById('app')?.classList.add('ready')
})

// 2. Awaiting the result of an async callback
const data = await domContentLoaded(async () => {
  const element = document.querySelector('#content')
  return element?.textContent
})

// 3. Awaiting DOM readiness without a callback
await domContentLoaded()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};