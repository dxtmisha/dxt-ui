import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domContentLoaded - Execute callback on DOMContentLoaded`}),`
`,c.jsx(n.h1,{id:`domcontentloaded`,children:c.jsx(n.code,{children:`domContentLoaded`})}),`
`,c.jsxs(n.p,{children:[`Executes a callback function when the `,c.jsx(n.code,{children:`DOMContentLoaded`}),` event is fired.`]}),`
`,c.jsxs(n.p,{children:[`If the DOM is already loaded (`,c.jsx(n.code,{children:`document.readyState`}),` is `,c.jsx(n.code,{children:`'interactive'`}),` or `,c.jsx(n.code,{children:`'complete'`}),`) or if executing in a non-DOM environment (such as SSR, when `,c.jsx(n.code,{children:`isServer`}),` is `,c.jsx(n.code,{children:`true`}),`), the callback function is executed immediately. Can also be called without arguments to simply await DOM readiness.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Optional callback function to execute when the DOM is loaded.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isServer = true`}),` — Whether to execute the callback in non-DOM/SSR environments (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Promise<T>`}),` — A promise that resolves with the return value of the callback function.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domContentLoaded } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};