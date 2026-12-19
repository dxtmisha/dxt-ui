import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domQuerySelectorAll - Select DOM elements`}),`
`,c.jsx(n.h1,{id:`domqueryselectorall`,children:c.jsx(n.code,{children:`domQuerySelectorAll`})}),`
`,c.jsxs(n.p,{children:[`Finds and returns a list of all HTML elements that match the specified CSS selectors. The returned result is a static (non-live) `,c.jsx(n.code,{children:`NodeList`}),`.`]}),`
`,c.jsxs(n.p,{children:[`The function checks for the presence of a browser (DOM) environment via `,c.jsx(n.code,{children:`isDomRuntime()`}),`. If executed on the server or in an environment without a DOM, it returns `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectors: string`}),` — A string containing one or more selectors to search for.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`NodeListOf<E> | undefined`}),` — A collection of matching elements (which could be an empty list if no matches are found), or `,c.jsx(n.code,{children:`undefined`}),` if the DOM is unavailable.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domQuerySelectorAll } from '@dxtmisha/functional-basic'

// Find all elements with a specific class
const items = domQuerySelectorAll('.list-item')

if (items) {
  items.forEach(item => {
    item.classList.add('active')
  })
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};