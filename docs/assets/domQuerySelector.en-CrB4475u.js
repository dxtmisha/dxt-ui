import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domQuerySelector - Select a DOM element`}),`
`,c.jsx(r.h1,{id:`domqueryselector`,children:c.jsx(r.code,{children:`domQuerySelector`})}),`
`,c.jsx(r.p,{children:`Finds and returns the first HTML element that matches the specified CSS selector.`}),`
`,c.jsxs(r.p,{children:[`The function checks for the presence of a browser (DOM) environment using `,c.jsx(r.code,{children:`isDomRuntime()`}),`. If the code is executing on the server (SSR) or the DOM is not available, the function safely returns `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`selectors: string`}),` — A string containing one or more CSS selectors to match against.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`E | undefined`}),` — The first matched element, or `,c.jsx(r.code,{children:`undefined`}),` if no matches are found or the DOM is unavailable.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { domQuerySelector } from '@dxtmisha/functional-basic'

// Find by class
const btn = domQuerySelector('.submit-button')

// Find by ID
const header = domQuerySelector('#main-header')

if (btn) {
  btn.textContent = 'Submit'
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};