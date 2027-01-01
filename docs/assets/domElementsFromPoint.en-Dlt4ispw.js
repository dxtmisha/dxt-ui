import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domElementsFromPoint - Retrieve elements at coordinates`}),`
`,c.jsx(r.h1,{id:`domelementsfrompoint`,children:c.jsx(r.code,{children:`domElementsFromPoint`})}),`
`,c.jsx(r.p,{children:`Returns an array of all DOM elements located at the specified coordinates relative to the browser viewport.`}),`
`,c.jsxs(r.p,{children:[`In non-DOM environments (such as server-side rendering with SSR) or when `,c.jsx(r.code,{children:`document.elementsFromPoint`}),` is not supported by the browser, the function safely returns an empty array `,c.jsx(r.code,{children:`[]`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`coordinator?: ImageCoordinator | null`}),` — Coordinates object `,c.jsx(r.code,{children:`{ x: number, y: number }`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`Element[]`}),` — An array of DOM elements ordered from topmost to bottommost along the Z-axis.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { domElementsFromPoint } from '@dxtmisha/functional-basic'

// Get all elements beneath coordinates
const elements = domElementsFromPoint({ x: 150, y: 300 })
console.log('Elements under point:', elements)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};