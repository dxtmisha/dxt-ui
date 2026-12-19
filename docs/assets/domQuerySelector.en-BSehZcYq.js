import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domQuerySelector - Select a DOM element`}),`
`,c.jsx(n.h1,{id:`domqueryselector`,children:c.jsx(n.code,{children:`domQuerySelector`})}),`
`,c.jsx(n.p,{children:`Finds and returns the first HTML element that matches the specified CSS selector.`}),`
`,c.jsxs(n.p,{children:[`The function checks for the presence of a browser (DOM) environment using `,c.jsx(n.code,{children:`isDomRuntime()`}),`. If the code is executing on the server (SSR) or the DOM is not available, the function safely returns `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectors: string`}),` — A string containing one or more CSS selectors to match against.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`E | undefined`}),` — The first matched element, or `,c.jsx(n.code,{children:`undefined`}),` if no matches are found or the DOM is unavailable.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domQuerySelector } from '@dxtmisha/functional-basic'

// Find by class
const btn = domQuerySelector('.submit-button')

// Find by ID
const header = domQuerySelector('#main-header')

if (btn) {
  btn.textContent = 'Submit'
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};