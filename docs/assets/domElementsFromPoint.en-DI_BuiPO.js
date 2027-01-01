import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/domElementsFromPoint - Retrieve elements at coordinates`}),`
`,c.jsx(t.h1,{id:`domelementsfrompoint`,children:c.jsx(t.code,{children:`domElementsFromPoint`})}),`
`,c.jsx(t.p,{children:`Returns an array of all DOM elements located at the specified coordinates relative to the browser viewport.`}),`
`,c.jsxs(t.p,{children:[`In non-DOM environments (such as server-side rendering with SSR) or when `,c.jsx(t.code,{children:`document.elementsFromPoint`}),` is not supported by the browser, the function safely returns an empty array `,c.jsx(t.code,{children:`[]`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`coordinator?: ImageCoordinator | null`}),` — Coordinates object `,c.jsx(t.code,{children:`{ x: number, y: number }`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Element[]`}),` — An array of DOM elements ordered from topmost to bottommost along the Z-axis.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domElementsFromPoint } from '@dxtmisha/functional-basic'

// Get all elements beneath coordinates
const elements = domElementsFromPoint({ x: 150, y: 300 })
console.log('Elements under point:', elements)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};