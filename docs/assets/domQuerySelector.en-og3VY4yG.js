import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domQuerySelector - Select a DOM element`}),`
`,c.jsx(t.h1,{id:`domqueryselector`,children:c.jsx(t.code,{children:`domQuerySelector`})}),`
`,c.jsx(t.p,{children:`Finds and returns the first HTML element that matches the specified CSS selector.`}),`
`,c.jsxs(t.p,{children:[`The function checks for the presence of a browser (DOM) environment using `,c.jsx(t.code,{children:`isDomRuntime()`}),`. If the code is executing on the server (SSR) or the DOM is not available, the function safely returns `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectors: string`}),` — A string containing one or more CSS selectors to match against.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`E | undefined`}),` — The first matched element, or `,c.jsx(t.code,{children:`undefined`}),` if no matches are found or the DOM is unavailable.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domQuerySelector } from '@dxtmisha/functional-basic'

// Find by class
const btn = domQuerySelector('.submit-button')

// Find by ID
const header = domQuerySelector('#main-header')

if (btn) {
  btn.textContent = 'Submit'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};