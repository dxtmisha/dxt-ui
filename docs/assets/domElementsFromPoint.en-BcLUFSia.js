import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domElementsFromPoint - Retrieve elements at coordinates`}),`
`,c.jsx(n.h1,{id:`domelementsfrompoint`,children:c.jsx(n.code,{children:`domElementsFromPoint`})}),`
`,c.jsx(n.p,{children:`Returns an array of all DOM elements located at the specified coordinates relative to the browser viewport.`}),`
`,c.jsxs(n.p,{children:[`In non-DOM environments (such as server-side rendering with SSR) or when `,c.jsx(n.code,{children:`document.elementsFromPoint`}),` is not supported by the browser, the function safely returns an empty array `,c.jsx(n.code,{children:`[]`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`coordinator?: ImageCoordinator | null`}),` — Coordinates object `,c.jsx(n.code,{children:`{ x: number, y: number }`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Element[]`}),` — An array of DOM elements ordered from topmost to bottommost along the Z-axis.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domElementsFromPoint } from '@dxtmisha/functional-basic'

// Get all elements beneath coordinates
const elements = domElementsFromPoint({ x: 150, y: 300 })
console.log('Elements under point:', elements)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};