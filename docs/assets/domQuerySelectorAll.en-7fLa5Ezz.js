import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domQuerySelectorAll - Select DOM elements`}),`
`,c.jsx(t.h1,{id:`domqueryselectorall`,children:c.jsx(t.code,{children:`domQuerySelectorAll`})}),`
`,c.jsxs(t.p,{children:[`Finds and returns a list of all HTML elements that match the specified CSS selectors. The returned result is a static (non-live) `,c.jsx(t.code,{children:`NodeList`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The function checks for the presence of a browser (DOM) environment via `,c.jsx(t.code,{children:`isDomRuntime()`}),`. If executed on the server or in an environment without a DOM, it returns `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectors: string`}),` — A string containing one or more selectors to search for.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`NodeListOf<E> | undefined`}),` — A collection of matching elements (which could be an empty list if no matches are found), or `,c.jsx(t.code,{children:`undefined`}),` if the DOM is unavailable.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domQuerySelectorAll } from '@dxtmisha/functional-basic'

// Find all elements with a specific class
const items = domQuerySelectorAll('.list-item')

if (items) {
  items.forEach(item => {
    item.classList.add('active')
  })
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};