import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domQuerySelectorAll - Select DOM elements`}),`
`,c.jsx(r.h1,{id:`domqueryselectorall`,children:c.jsx(r.code,{children:`domQuerySelectorAll`})}),`
`,c.jsxs(r.p,{children:[`Finds and returns a list of all HTML elements that match the specified CSS selectors. The returned result is a static (non-live) `,c.jsx(r.code,{children:`NodeList`}),`.`]}),`
`,c.jsxs(r.p,{children:[`The function checks for the presence of a browser (DOM) environment via `,c.jsx(r.code,{children:`isDomRuntime()`}),`. If executed on the server or in an environment without a DOM, it returns `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`selectors: string`}),` — A string containing one or more selectors to search for.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`NodeListOf<E> | undefined`}),` — A collection of matching elements (which could be an empty list if no matches are found), or `,c.jsx(r.code,{children:`undefined`}),` if the DOM is unavailable.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { domQuerySelectorAll } from '@dxtmisha/functional-basic'

// Find all elements with a specific class
const items = domQuerySelectorAll('.list-item')

if (items) {
  items.forEach(item => {
    item.classList.add('active')
  })
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};